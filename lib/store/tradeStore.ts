"use client";
import { create } from "zustand";

export interface TradeItem {
  id: string;
  title: string;
  price: number;
  priceNegotiable: boolean;
  category: string;
  status: "판매중" | "예약중" | "거래완료";
  region: string;
  images: string[];
  description: string;
  condition: string;
  sellerId: string;
  zaloId: string;
  messengerUrl: string;
  views: number;
  likes: number;
  createdAt: string;
}

export interface TradeFilter {
  category: string[];
  region: string[];
  priceMin: number;
  priceMax: number;
  status: "all" | "판매중" | "예약중" | "거래완료";
  dateRange: "today" | "3days" | "1week" | "all";
  sort: "latest" | "price_asc" | "price_desc" | "popular";
}

interface TradeState {
  items: TradeItem[];
  filters: TradeFilter;
  likedItems: string[];
  setItems: (items: TradeItem[]) => void;
  setFilter: (filter: Partial<TradeFilter>) => void;
  resetFilter: () => void;
  toggleLike: (id: string) => void;
}

const defaultFilter: TradeFilter = {
  category: [],
  region: [],
  priceMin: 0,
  priceMax: 100000000,
  status: "all",
  dateRange: "all",
  sort: "latest",
};

export const useTradeStore = create<TradeState>((set) => ({
  items: [],
  filters: defaultFilter,
  likedItems: [],
  setItems: (items) => set({ items }),
  setFilter: (filter) =>
    set((state) => ({ filters: { ...state.filters, ...filter } })),
  resetFilter: () => set({ filters: defaultFilter }),
  toggleLike: (id) =>
    set((state) => ({
      likedItems: state.likedItems.includes(id)
        ? state.likedItems.filter((i) => i !== id)
        : [...state.likedItems, id],
    })),
}));
