import React, { useState } from "react";
import { motion } from "framer-motion";
import { MessageCircle, Heart, Share2, Plus, Search, TrendingUp, Clock, User } from "lucide-react";
import { AppLayout } from "@/components/layout/AppLayout";
import { AppHeader } from "@/components/layout/AppHeader";
import { cn } from "@/lib/utils";
import { useLang } from "@/contexts/LanguageContext";

interface Post {
  id: string;
  author: string;
  avatar: string;
  location: string;
  content: string;
  image?: string;
  likes: number;
  comments: number;
  timeAgo: string;
  isLiked: boolean;
  tags: string[];
}

type TabType = "trending" | "recent" | "following";

export default function CommunityScreen() {
  const { t } = useLang();
  const [activeTab, setActiveTab] = useState<TabType>("trending");
  const [searchQuery, setSearchQuery] = useState("");
  const [posts, setPosts] = useState<Post[]>([
    {
      id: "1",
      author: "Venkatesh R.",
      avatar: "V",
      location: "Thanjavur, TN",
      content: t("community.post_1"),
      likes: 24,
      comments: 12,
      timeAgo: t("time.hours_ago", { count: 2 }),
      isLiked: false,
      tags: [t("crops.rice"), t("community.tag_nutrient")],
    },
    {
      id: "2",
      author: "Lakshmi Devi",
      avatar: "L",
      location: "Madurai, TN",
      content: t("community.post_2"),
      image: "https://images.unsplash.com/photo-1574943320219-553eb213f72d?w=800",
      likes: 89,
      comments: 34,
      timeAgo: t("time.hours_ago", { count: 5 }),
      isLiked: true,
      tags: [t("community.tag_success"), t("community.tag_sri")],
    },
    {
      id: "3",
      author: "Murugan K.",
      avatar: "M",
      location: "Salem, TN",
      content: t("community.post_3"),
      likes: 15,
      comments: 8,
      timeAgo: t("time.days_ago", { count: 1 }),
      isLiked: false,
      tags: [t("community.tag_irrigation"), t("crops.sugarcane")],
    },
  ]);

  const toggleLike = (postId: string) => {
    setPosts((prev) =>
      prev.map((post) => {
        if (post.id === postId) {
          return {
            ...post,
            isLiked: !post.isLiked,
            likes: post.isLiked ? post.likes - 1 : post.likes + 1,
          };
        }
        return post;
      })
    );
  };

  const tabs: { key: TabType; label: string; icon: React.ElementType }[] = [
    { key: "trending", label: t("community.tab_trending"), icon: TrendingUp },
    { key: "recent", label: t("community.tab_recent"), icon: Clock },
    { key: "following", label: t("community.tab_following"), icon: User },
  ];

  return (
    <AppLayout>
      <AppHeader title={t("feature.community.title")} showNotifications />

      <div className="px-4 pb-6">
        <div className="relative mt-4 mb-4">
          <Search className="absolute left-4 top-1/2 -translate-y-1/2 w-5 h-5 text-muted-foreground" />
          <input
            type="text"
            placeholder={t("community.search")}
            value={searchQuery}
            onChange={(e) => setSearchQuery(e.target.value)}
            className="w-full h-12 pl-12 pr-4 rounded-xl bg-muted/50 border border-border/50 focus:outline-none focus:border-gold/50"
          />
        </div>

        <div className="flex gap-2 mb-6 overflow-x-auto pb-2 -mx-4 px-4">
          {tabs.map((tab) => (
            <button
              key={tab.key}
              onClick={() => setActiveTab(tab.key)}
              className={cn(
                "flex items-center gap-2 px-4 py-2 rounded-full text-sm font-medium whitespace-nowrap transition-all",
                activeTab === tab.key
                  ? "bg-gradient-gold text-forest shadow-gold"
                  : "bg-muted/50 text-muted-foreground hover:bg-muted"
              )}
            >
              <tab.icon className="w-4 h-4" />
              {tab.label}
            </button>
          ))}
        </div>

        <div className="space-y-4">
          {posts.map((post, index) => (
            <motion.div
              key={post.id}
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: index * 0.1 }}
              className="p-4 rounded-2xl bg-card shadow-soft border border-border/30"
            >
              <div className="flex items-center gap-3 mb-3">
                <div className="w-10 h-10 rounded-full bg-gradient-gold flex items-center justify-center text-forest font-semibold">
                  {post.avatar}
                </div>
                <div className="flex-1">
                  <p className="font-semibold text-foreground">{post.author}</p>
                  <p className="text-xs text-muted-foreground">
                    {post.location} • {post.timeAgo}
                  </p>
                </div>
              </div>

              <p className="text-foreground mb-3 leading-relaxed">{post.content}</p>

              {post.image && (
                <div className="rounded-xl overflow-hidden mb-3 -mx-1">
                  <img src={post.image} alt="" className="w-full h-48 object-cover" />
                </div>
              )}

              <div className="flex flex-wrap gap-2 mb-3">
                {post.tags.map((tag) => (
                  <span key={tag} className="px-2 py-1 rounded-full bg-gold/10 text-gold-dark text-xs">
                    #{tag.replace(/\s/g, "")}
                  </span>
                ))}
              </div>

              <div className="flex items-center justify-between pt-3 border-t border-border/30">
                <button
                  onClick={() => toggleLike(post.id)}
                  className={cn(
                    "flex items-center gap-2 text-sm transition-colors",
                    post.isLiked ? "text-destructive" : "text-muted-foreground hover:text-foreground"
                  )}
                >
                  <Heart className={cn("w-5 h-5", post.isLiked && "fill-current")} />
                  {post.likes}
                </button>
                <button className="flex items-center gap-2 text-sm text-muted-foreground hover:text-foreground transition-colors">
                  <MessageCircle className="w-5 h-5" />
                  {post.comments}
                </button>
                <button className="flex items-center gap-2 text-sm text-muted-foreground hover:text-foreground transition-colors">
                  <Share2 className="w-5 h-5" />
                  {t("common.share")}
                </button>
              </div>
            </motion.div>
          ))}
        </div>

        <motion.button
          className="fixed bottom-24 right-4 w-14 h-14 rounded-full bg-gradient-gold shadow-gold flex items-center justify-center z-40"
          whileHover={{ scale: 1.1 }}
          whileTap={{ scale: 0.9 }}
          aria-label={t("community.new_post")}
        >
          <Plus className="w-6 h-6 text-forest" />
        </motion.button>
      </div>
    </AppLayout>
  );
}
