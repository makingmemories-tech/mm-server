export interface Media {
    url: string;
    key: string;
    dimensions: {
        width?: number;
        height?: number;
    };
    isThumbnail?: boolean;
}