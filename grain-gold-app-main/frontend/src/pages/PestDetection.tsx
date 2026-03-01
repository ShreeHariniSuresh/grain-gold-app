import React, { useState, useRef, useEffect } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import {
  Camera,
  Upload,
  AlertTriangle,
  CheckCircle,
  Loader2
} from 'lucide-react';
import { AppLayout } from '@/components/layout/AppLayout';
import { AppHeader } from '@/components/layout/AppHeader';
import { GoldButton } from '@/components/ui/GoldButton';
import { useNavigate } from 'react-router-dom';
import { useTranslation } from "react-i18next";

type DetectionState = 'idle' | 'camera' | 'uploading' | 'analyzing' | 'result';

interface DetectionResult {
  disease: string;
  confidence: number;
  cause: string;
  treatment: string[];
  prevention: string[];
}

export default function PestDetection() {
  const [state, setState] = useState<DetectionState>('idle');
  const [selectedImage, setSelectedImage] = useState<string | null>(null);
  const [result, setResult] = useState<DetectionResult | null>(null);
  const fileInputRef = useRef<HTMLInputElement>(null);
  const navigate = useNavigate();
  const videoRef = useRef<HTMLVideoElement>(null);
  const canvasRef = useRef<HTMLCanvasElement>(null);
  const { t, i18n } = useTranslation();

  // ---------------------------
  // Image Select
  // ---------------------------
  const handleImageSelect = (event: React.ChangeEvent<HTMLInputElement>) => {
    const file = event.target.files?.[0];
    if (!file) return;

    const reader = new FileReader();
    reader.onload = (e) => {
      setSelectedImage(e.target?.result as string);
      analyzeImage(file);
    };
    reader.readAsDataURL(file);
  };

  // ---------------------------
  // Backend API Call
  // ---------------------------
  const analyzeImage = async (file: File) => {
    
    try {
      setState('uploading');

      const formData = new FormData();
      formData.append('file', file);
      formData.append('lang', i18n.language);

      setState('analyzing');

      const response = await fetch('http://localhost:5000/detect-pest', {
        method: 'POST',
        body: formData
      });

      if (!response.ok) {
        throw new Error('Backend error');
      }

      const data = await response.json();

      /**
       * Expected backend response:
       * {
       *   results: [
       *     {
       *       detections: [
       *         { class: "aphid", confidence: 0.91 }
       *       ]
       *     }
       *   ]
       * }
       */

      const detection =
        data?.results?.[0]?.detections?.[0];

      if (!detection) {
        throw new Error('No pest detected');
      }

      const pestInfo = await fetch(
  `http://localhost:5000/pest-info/${encodeURIComponent(detection.class)}`
);
const pestData = await pestInfo.json();

setResult({
  disease: detection.class,
  confidence: Math.round(detection.confidence * 100),
  cause: pestData.cause,
  treatment: pestData.treatment,
  prevention: pestData.prevention
});


      setState('result');
    } catch (error) {
      console.error(error);
      alert('Failed to analyze image. Please try again.');
      resetDetection();
    }
  };

  const resetDetection = () => {
    setState('idle');
    setSelectedImage(null);
    setResult(null);
  };
  // ---------------------------
// Open Camera
// ---------------------------
const openCamera = () => {
  setState("camera");
};
useEffect(() => {
  if (state === "camera") {
    navigator.mediaDevices.getUserMedia({ video: true })
      .then((stream) => {
        if (videoRef.current) {
          videoRef.current.srcObject = stream;
          videoRef.current.play();
        }
      })
      .catch((error) => {
        console.error("Camera error:", error);
      });
  }
}, [state]);

// ---------------------------
// Stop Camera
// ---------------------------
const stopCamera = () => {
  const stream = videoRef.current?.srcObject as MediaStream;
  stream?.getTracks().forEach(track => track.stop());
};

// ---------------------------
// Capture Image
// ---------------------------
const captureImage = async () => {
  if (!videoRef.current || !canvasRef.current) return;

  const video = videoRef.current;
  const canvas = canvasRef.current;
  const context = canvas.getContext("2d");

  const MAX_WIDTH = 640;
  const scale = MAX_WIDTH / video.videoWidth;

  canvas.width = MAX_WIDTH;
  canvas.height = video.videoHeight * scale;


  context?.drawImage(video, 0, 0, canvas.width, canvas.height);


  // Get base64 data
  const imageData = canvas.toDataURL("image/jpeg", 0.9);
  setSelectedImage(imageData);

  stopCamera();
  setState("uploading");

  // 🔥 Convert base64 properly
  const byteString = atob(imageData.split(",")[1]);
  const mimeString = imageData.split(",")[0].split(":")[1].split(";")[0];

  const ab = new ArrayBuffer(byteString.length);
  const ia = new Uint8Array(ab);

  for (let i = 0; i < byteString.length; i++) {
    ia[i] = byteString.charCodeAt(i);
  }

  const blob = new Blob([ab], { type: mimeString });
  const file = new File([blob], "captured.jpg", { type: mimeString });

  analyzeImage(file);
};
let treatmentList: string[] = [];
let preventionList: string[] = [];

if (result) {
  if (i18n.language === "ta") {
    treatmentList = t(
      `pests.${result.disease}.treatment`,
      { returnObjects: true }
    ) as string[];

    preventionList = t(
      `pests.${result.disease}.prevention`,
      { returnObjects: true }
    ) as string[];
  } else {
    treatmentList = result.treatment;
    preventionList = result.prevention;
  }
}

  return (
    <AppLayout>
      <AppHeader title={t("pest.pageTitle")} showBack />

      <div className="px-4 pb-6">
        <AnimatePresence mode="wait">

          {/* ---------------- IDLE ---------------- */}
          {state === 'idle' && (
            <motion.div
              key="idle"
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: -20 }}
              className="mt-6"
            >
              <div className="text-center mb-8">
                <h2 className="font-display text-xl font-semibold">
                  {t("pest.scanTitle")}
                </h2>
                <p className="text-muted-foreground">
                  {t("pest.scanSubtitle")}
                </p>
              </div>

              <div
                onClick={() => fileInputRef.current?.click()}
                className="relative h-64 rounded-2xl border-2 border-dashed border-gold/30 bg-gold/5 flex flex-col items-center justify-center cursor-pointer hover:border-gold/50 transition-all"
              >
                <div className="p-4 rounded-full bg-gold/20 mb-4">
                  <Upload className="w-8 h-8 text-gold" />
                </div>
                <p className="font-medium">{t("pest.tapUpload")}</p>
                <p className="text-sm text-muted-foreground mt-1">
                  {t("pest.fileFormat")}
                </p>

                <input
                  ref={fileInputRef}
                  type="file"
                  accept="image/*"
                  onChange={handleImageSelect}
                  className="hidden"
                />
              </div>

              <div className="flex items-center gap-4 my-6">
                <div className="flex-1 h-px bg-border" />
                <span className="text-sm text-muted-foreground">or</span>
                <div className="flex-1 h-px bg-border" />
              </div>

              <GoldButton
            onClick={openCamera}
            variant="secondary"
            className="w-full"
          >
            <Camera className="w-5 h-5" />
            {t("pest.useCamera")}
          </GoldButton>
                      </motion.div>
                    )}
          {state === "camera" && (
            <motion.div
              key="camera"
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              exit={{ opacity: 0 }}
              className="mt-6 flex flex-col items-center gap-4"
            >
              <video
                ref={videoRef}
                autoPlay
                playsInline
                muted
                className="w-full h-[500px] md:h-[600px] bg-black rounded-3xl object-cover shadow-lg"
              />

              <div className="flex gap-3 w-full">
                <GoldButton onClick={captureImage} className="flex-1">
                  {t("common.capture")}
                </GoldButton>

                <GoldButton
                  variant="outline"
                  onClick={() => {
                    stopCamera();
                    setState("idle");
                  }}
                  className="flex-1"
                >
                  {t("common.cancel")}
                </GoldButton>
              </div>

              <canvas ref={canvasRef} className="hidden" />
            </motion.div>
          )}
          {/* ---------------- LOADING ---------------- */}
          {(state === 'uploading' || state === 'analyzing') && (
            <motion.div
              key="loading"
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: -20 }}
              className="mt-6 flex flex-col items-center"
            >
              {selectedImage && (
                <div className="w-full h-64 rounded-2xl overflow-hidden mb-6">
                  <img
                    src={selectedImage}
                    alt="Selected crop"
                    className="w-full h-full object-cover"
                  />
                </div>
              )}

              <motion.div
                animate={{ rotate: 360 }}
                transition={{ duration: 1, repeat: Infinity, ease: 'linear' }}
              >
                <Loader2 className="w-10 h-10 text-gold" />
              </motion.div>

              <p className="mt-4 font-semibold">
                {state === 'uploading'
                  ? 'Uploading image...'
                  : 'Analyzing with AI...'}
              </p>
            </motion.div>
          )}

          {/* ---------------- RESULT ---------------- */}
          {state === 'result' && result && (
            <motion.div
              key="result"
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: -20 }}
              className="mt-6"
            >
              <div className="p-5 rounded-2xl bg-card border mb-4">
                <div className="flex justify-between mb-2">
                  <h3 className="text-xl font-bold">
                    {result.disease}
                  </h3>
                  <span className="px-3 py-1 rounded-full bg-gold/20 text-gold">
                    {result.confidence}% {t("pest.match")}
                  </span>
                </div>
                <p className="text-sm text-muted-foreground">
                  {result.cause}
                </p>
              </div>

              <div className="p-5 rounded-2xl bg-card border mb-4">
                <h4 className="font-semibold flex gap-2 mb-2">
                  <AlertTriangle className="w-4 h-4 text-destructive" />
                  {t("pest.treatment")}
                </h4>

                <ul className="space-y-1 text-sm text-muted-foreground">
                  {treatmentList.map((item, index) => (
                    <li key={index}>• {item}</li>
                  ))}
                </ul>
              </div>

              <div className="p-5 rounded-2xl bg-card border mb-6">
                <h4 className="font-semibold flex gap-2 mb-2">
                  <CheckCircle className="w-4 h-4 text-secondary" />
                  {t("pest.prevention")}
                </h4>

                <ul className="space-y-1 text-sm text-muted-foreground">
                  {preventionList.map((item, index) => (
                    <li key={index}>✓ {item}</li>
                  ))}
                </ul>
              </div>
              <div className="grid grid-cols-2 gap-3">
                <GoldButton variant="outline" onClick={resetDetection}>
                  {t("common.scanAgain")}
                </GoldButton>
                <GoldButton
  onClick={() =>
    navigate('/chat', {
      state: {
        pest: result.disease,
        confidence: result.confidence
      }
    })
  }
>
  {t("pest.askExpert")}
</GoldButton>

              </div>
            </motion.div>
          )}

        </AnimatePresence>
      </div>
    </AppLayout>
  );
}
