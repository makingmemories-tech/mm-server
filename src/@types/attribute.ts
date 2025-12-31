import { Media } from "./media";

export type AttributeOption = {
    value: string;
} | {
    color: string;
} | {
    media: Media;
};

export interface Attribute {
    name: string;
    description: string;
    options: AttributeOption[];
    priority: number;
}