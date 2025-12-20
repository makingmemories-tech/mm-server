export interface Media {
    _id?: string;
    url: string;
    key?: string;
    dimensions?: {
        width?: number;
        height?: number;
    };
    isThumbnail?: boolean;
}