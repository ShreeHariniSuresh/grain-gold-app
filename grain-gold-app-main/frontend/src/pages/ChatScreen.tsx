import React, { useState, useRef, useEffect } from 'react';
import { motion } from 'framer-motion';
import { Send, Bot, User, Mic, Paperclip, Sparkles } from 'lucide-react';
import { AppLayout } from '@/components/layout/AppLayout';
import { AppHeader } from '@/components/layout/AppHeader';
import { cn } from '@/lib/utils';
import { useTranslation } from "react-i18next";

interface Message {
  id: string;
  role: 'user' | 'assistant';
  content: string;
  timestamp: Date;
}

const suggestedQuestions = [
  "How to control aphids in cotton?",
  "Best time to plant rice?",
  "காய்கறிகளுக்கு இயற்கை பூச்சிக்கொல்லிகள்",
  "மண்ணின் வளத்தை எப்படி மேம்படுத்துவது?",
];

export default function ChatScreen() {
  const [messages, setMessages] = useState<Message[]>([
    {
      id: '1',
      role: 'assistant',
      content:
        "Hello! 👋 I'm your AI farming assistant. I can help you with crop management, pest control, weather advice, and more. How can I help you today?",
      timestamp: new Date(),
    },
  ]);

  const [input, setInput] = useState('');
  const [isTyping, setIsTyping] = useState(false);
  const [selectedImage, setSelectedImage] = useState<string | null>(null);
  const { t, i18n } = useTranslation();
  const messagesEndRef = useRef<HTMLDivElement>(null);
  const fileInputRef = useRef<HTMLInputElement>(null);

  const scrollToBottom = () => {
    messagesEndRef.current?.scrollIntoView({ behavior: 'smooth' });
  };

  useEffect(() => {
    scrollToBottom();
  }, [messages, isTyping]);

  const sendMessage = async (content: string) => {
    if (!content.trim() && !selectedImage) return;

    const userMessage: Message = {
      id: Date.now().toString(),
      role: 'user',
      content: content.trim() || "📷 Image sent",
      timestamp: new Date(),
    };

    setMessages(prev => [...prev, userMessage]);
    setInput('');
    setIsTyping(true);

    try {
      const res = await fetch("http://localhost:5000/api/chat", {
  method: "POST",
  headers: { "Content-Type": "application/json" },
  body: JSON.stringify({
    message: content,
    language: i18n.language,   // 🔥 send current language
    image: selectedImage,
  }),
});

      if (!res.ok) throw new Error("Backend error");

      const data = await res.json();

      const assistantMessage: Message = {
        id: (Date.now() + 1).toString(),
        role: 'assistant',
        content: data.reply || "No response from AI",
        timestamp: new Date(),
      };

      setMessages(prev => [...prev, assistantMessage]);

    } catch (error) {
      setMessages(prev => [
        ...prev,
        {
          id: (Date.now() + 2).toString(),
          role: 'assistant',
          content: "⚠️ Unable to connect to AI server. Is backend running?",
          timestamp: new Date(),
        },
      ]);
    } finally {
      setIsTyping(false);
      setSelectedImage(null);
    }
  };

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    sendMessage(input);
  };

  return (
    <AppLayout showNav={false}>
      <AppHeader title={t("chat.title")} showBack />

      <div className="flex flex-col h-[calc(100vh-4rem)]">

        {/* Messages */}
        <div className="flex-1 overflow-y-auto px-4 py-4 space-y-4">
          {messages.map((message) => (
            <motion.div
              key={message.id}
              initial={{ opacity: 0, y: 10 }}
              animate={{ opacity: 1, y: 0 }}
              className={cn(
                "flex gap-3",
                message.role === 'user' && "flex-row-reverse"
              )}
            >
              <div className={cn(
                "flex-shrink-0 w-8 h-8 rounded-full flex items-center justify-center",
                message.role === 'assistant'
                  ? "bg-gradient-gold"
                  : "bg-secondary"
              )}>
                {message.role === 'assistant'
                  ? <Bot className="w-4 h-4 text-forest" />
                  : <User className="w-4 h-4 text-secondary-foreground" />
                }
              </div>

              <div className={cn(
                "max-w-[80%] p-4 rounded-2xl",
                message.role === 'assistant'
                  ? "bg-card border border-border/30 shadow-soft rounded-tl-sm"
                  : "bg-secondary text-secondary-foreground rounded-tr-sm"
              )}>
                <p className="text-sm whitespace-pre-line">{message.content}</p>
                <span className={cn(
                  "text-[10px] mt-2 block",
                  message.role === 'assistant'
                    ? "text-muted-foreground"
                    : "text-secondary-foreground/70"
                )}>
                  {message.timestamp.toLocaleTimeString([], {
                    hour: '2-digit',
                    minute: '2-digit',
                  })}
                </span>
              </div>
            </motion.div>
          ))}

          {isTyping && (
            <motion.div className="flex gap-3">
              <div className="w-8 h-8 rounded-full bg-gradient-gold flex items-center justify-center">
                <Bot className="w-4 h-4 text-forest" />
              </div>
              <div className="bg-card border border-border/30 shadow-soft p-4 rounded-2xl rounded-tl-sm">
                <div className="flex gap-1">
                  {[0, 1, 2].map(i => (
                    <motion.div
                      key={i}
                      className="w-2 h-2 rounded-full bg-gold"
                      animate={{ y: [0, -5, 0] }}
                      transition={{ duration: 0.5, repeat: Infinity, delay: i * 0.1 }}
                    />
                  ))}
                </div>
              </div>
            </motion.div>
          )}

          <div ref={messagesEndRef} />
        </div>

        {/* Image Preview */}
        {selectedImage && (
          <div className="px-4 pb-2">
            <img
              src={`data:image/jpeg;base64,${selectedImage}`}
              className="h-24 rounded-lg border"
            />
          </div>
        )}

        {/* Hidden File Input */}
        <input
          type="file"
          accept="image/*"
          ref={fileInputRef}
          style={{ display: "none" }}
          onChange={(e) => {
            const file = e.target.files?.[0];
            if (!file) return;

            const reader = new FileReader();
            reader.onloadend = () => {
              const base64 = reader.result as string;
              setSelectedImage(base64.split(",")[1]);
            };
            reader.readAsDataURL(file);
          }}
        />

        {/* Suggested Questions */}
        {messages.length === 1 && (
          <div className="px-4 pb-2">
            <p className="text-xs text-muted-foreground mb-2 flex items-center gap-1">
              <Sparkles className="w-3 h-3" />
              Try asking:
            </p>
            <div className="flex flex-wrap gap-2">
              {suggestedQuestions.map(q => (
                <button
                  key={q}
                  onClick={() => sendMessage(q)}
                  className="px-3 py-1.5 rounded-full bg-gold/10 text-gold-dark text-xs hover:bg-gold/20"
                >
                  {q}
                </button>
              ))}
            </div>
          </div>
        )}

        {/* Input */}
        <form onSubmit={handleSubmit} className="p-4 bg-card border-t">
          <div className="flex items-center gap-2">
            <button
              type="button"
              onClick={() => fileInputRef.current?.click()}
              className="p-2 rounded-full text-muted-foreground hover:bg-muted"
            >
              <Paperclip className="w-5 h-5" />
            </button>

            <input
              type="text"
              value={input}
              onChange={(e) => setInput(e.target.value)}
              placeholder="Ask about farming..."
              className="flex-1 h-12 px-4 rounded-full bg-muted/50 border"
            />

            <button
              type="submit"
              disabled={!input.trim() && !selectedImage}
              className="p-3 rounded-full bg-gradient-gold text-forest"
            >
              <Send className="w-5 h-5" />
            </button>
          </div>
        </form>

      </div>
    </AppLayout>
  );
}
