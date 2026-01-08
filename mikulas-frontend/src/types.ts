export interface Child {
    id: number;
    name: string;
    location: string;
    wasGood: boolean;
}

export interface Gift {
    id: number;
    name: string;
    material: string;
    wheight: number;
}

export interface KidToToy {
    A: number; // child id
    B: number; // toy id
}
