export interface Child {
    id: number;
    name: string;
    location: string;
    wasGood: boolean;
}

export type Material = 'wood' | 'metal' | 'plastic' | 'other';

export interface Gift {
    id: number;
    name: string;
    material: Material;
    wheight: number;
}

export interface ChildGift {
    childId: number;
    giftId: number;
}

export interface SantaContextType {
    childData: Child[];
    giftData: Gift[];
    fetchChildren: () => Promise<Child[]>;
    fetchGifts: () => Promise<Gift[]>;
    getGiftsOfChild: (id: number) => Promise<Gift[]>;

    createGift: (gift: Omit<Gift, 'id'>) => Promise<Gift>;
    deleteGift: (id: number) => Promise<void>;
 
    assignGiftToChild: (childId: number, giftId: number) => Promise<void>;
    removeGiftFromChild: (childId: number, giftId: number) => Promise<void>;
}

export type GiftProps = {
  gift: Gift;
  onDelete: (id: number) => Promise<void>;
};