export interface Media {
    url: string;
    dimensions: {
        width?: number;
        height?: number;
    };
    isThumbnail?: boolean;
}