export type Rarity = "rare" | "epic" | "mythic";

export interface LocalBadge {
    id: string;
    name: string;
    icon: string;
    link?: string;
    rarity?: Rarity;
    hidden?: boolean;
    after?: number;
}

export interface FormValues {
    name: string;
    link?: string;
    icon: string;
    rarity?: Rarity;
}

export interface PositionProps {
    onBefore(): void;
    onAfter(): void;
    disableBefore: boolean;
    disableAfter: boolean;
}
