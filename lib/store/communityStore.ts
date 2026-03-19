"use client";
import { create } from "zustand";

export interface CommunityPost {
  id: string;
  category: string;
  title: string;
  content: string;
  authorId: string;
  images: string[];
  likes: number;
  commentCount: number;
  views: number;
  isPinned: boolean;
  createdAt: string;
}

interface CommunityState {
  posts: CommunityPost[];
  activeCategory: string;
  likedPosts: string[];
  setPosts: (posts: CommunityPost[]) => void;
  setCategory: (cat: string) => void;
  toggleLike: (id: string) => void;
}

export const useCommunityStore = create<CommunityState>((set) => ({
  posts: [],
  activeCategory: "전체",
  likedPosts: [],
  setPosts: (posts) => set({ posts }),
  setCategory: (activeCategory) => set({ activeCategory }),
  toggleLike: (id) =>
    set((state) => ({
      likedPosts: state.likedPosts.includes(id)
        ? state.likedPosts.filter((i) => i !== id)
        : [...state.likedPosts, id],
    })),
}));
