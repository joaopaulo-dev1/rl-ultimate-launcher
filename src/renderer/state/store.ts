import { create } from "zustand";

export type Rarity = "bronze" | "silver" | "gold" | "totw" | "icon" | "hero";

export interface InventoryItem {
  id: string;
  name: string;
  rarity: Rarity;
  iconUrl: string;
}

export interface Pack {
  id: string;
  name: string;
  cost: number;
  currency: "coins" | "credits";
  itemCount: number;
}

interface LauncherState {
  coins: number;
  credits: number;
  inventory: InventoryItem[];
  activeTab: "home" | "garage" | "market" | "sbc" | "store";
  openingPack: Pack | null;
  setActiveTab: (tab: LauncherState["activeTab"]) => void;
  spendCurrency: (pack: Pack) => boolean;
  addToInventory: (item: InventoryItem) => void;
  startPackOpen: (pack: Pack) => void;
  finishPackOpen: () => void;
}

export const useLauncherStore = create<LauncherState>((set, get) => ({
  coins: 4200,
  credits: 150,
  inventory: [],
  activeTab: "home",
  openingPack: null,

  setActiveTab: (tab) => set({ activeTab: tab }),

  spendCurrency: (pack) => {
    const state = get();
    const balance = pack.currency === "coins" ? state.coins : state.credits;
    if (balance < pack.cost) return false;
    set(
      pack.currency === "coins"
        ? { coins: balance - pack.cost }
        : { credits: balance - pack.cost }
    );
    return true;
  },

  addToInventory: (item) =>
    set((state) => ({ inventory: [...state.inventory, item] })),

  startPackOpen: (pack) => set({ openingPack: pack }),
  finishPackOpen: () => set({ openingPack: null }),
}));
