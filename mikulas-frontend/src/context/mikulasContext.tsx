/* eslint-disable @typescript-eslint/no-unused-vars */
import {
  createContext,
  useEffect,
  useState,
  type PropsWithChildren,
} from "react";
import type { Child, Gift, SantaContextType } from "../types";

const defaultContextValue: SantaContextType = {
  childData: [] as Child[],
  giftData: [] as Gift[],

  fetchChildren: async () => [] as Child[],
  fetchGifts: async () => [] as Gift[],
  getGiftsOfChild: async (_id: number) => [] as Gift[],

  createGift: async (_gift: Omit<Gift, "id">) => ({
    id: 0,
    name: "",
    material: "other",
    wheight: 0,
  }),
  deleteGift: async (_id: number) => {},

  assignGiftToChild: async (_childId: number, _giftId: number) => {},
  removeGiftFromChild: async (_childId: number, _giftId: number) => {},
};


export const SantaContext = createContext(defaultContextValue);

const BASE_URL = "http://localhost:3000";

export function SantaProvider(props: PropsWithChildren) {
  const [childData, setChildData] = useState<Child[]>([]);
  const [giftData, setGiftData] = useState<Gift[]>([]);

  async function fetchChildren() {
    const response = await fetch(`${BASE_URL}/children`);

    if (!response.ok) {
      const errorText = await response.text();
      console.error("Fetch children failed:", errorText);
      throw new Error(errorText);
    }

    const data = await response.json();
    setChildData(data);
    return data;
  }

  async function fetchGifts() {
    const response = await fetch(`${BASE_URL}/toys`);

    if (!response.ok) {
      const errorText = await response.text();
      console.error("Fetch gifts failed:", errorText);
      throw new Error(errorText);
    }

    const data = await response.json();
    setGiftData(data);
    return data;
  }

  async function getGiftsOfChild(id: number) {
    const response = await fetch(`${BASE_URL}/children/${id}/toys`);
    if (!response.ok) {
      const errorText = await response.text();
      console.error("Get gifts of child failed:", errorText);
      throw new Error(errorText);
    }
    const data = await response.json();
    return data;
  }

  async function createGift(gift: Omit<Gift, "id">) {
    const response = await fetch(`${BASE_URL}/toys`, {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({
        name: gift.name,
        material: gift.material,
        wheight: gift.wheight,
      }),
    });

    if (!response.ok) {
      const errorText = await response.text();
      console.error("Create gift failed:", errorText);
      throw new Error(errorText);
    }

    const data = await response.json();
    fetchGifts();
    return data;
  }

  async function deleteGift(id: number) {
    const response = await fetch(`${BASE_URL}/toys/${id}`, {
      method: "DELETE",
    });

    if (!response.ok) {
      const errorText = await response.text();
      console.error("Delete gift failed:", errorText);
      throw new Error(errorText);
    }

    fetchGifts();
  }

  async function assignGiftToChild(childId: number, giftId: number) {
    const response = await fetch(
      `${BASE_URL}/children/${childId}/toys/${giftId}`,
      {
        method: "PUT",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ giftId }),
      }
    );

    if (!response.ok) {
      const errorText = await response.text();
      console.error("Assign gift to child failed:", errorText);
      throw new Error(errorText);
    }

    fetchChildren();
  }

  async function removeGiftFromChild(childId: number, giftId: number) {
    const response = await fetch(`${BASE_URL}/children/${childId}/toys/${giftId}`, {
      method: "DELETE",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({ giftId }),
    });

    if (!response.ok) {
      const errorText = await response.text();
      console.error("Remove gift from child failed:", errorText);
      throw new Error(errorText);
    }

    fetchChildren();
  }

  useEffect(() => {
    const loadData = async () => {
      await fetchChildren();
      await fetchGifts();
    };

    loadData();
  }, []);

  const contextValue = {
    childData,
    giftData,
    fetchChildren,
    fetchGifts,
    getGiftsOfChild,
    createGift,
    deleteGift,
    assignGiftToChild,
    removeGiftFromChild,
  };

  return (
    <SantaContext.Provider value={contextValue}>
      {props.children}
    </SantaContext.Provider>
  );
}