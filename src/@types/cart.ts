import { Types } from "mongoose";
import { Pricing } from "./pricing";
import { Media } from "./media";

export interface CartItem {
    _id?: Types.ObjectId;
    userId: Types.ObjectId;
    quantity?: number;
    designId?: Types.ObjectId;
    productData?: {
        _id?: string;
        categoryId?: string;
        priceDetails?: Pricing;
        perLayerPriceDetails?: Pricing;
        tax?: {
            taxType?: string;
            taxValue?: number;
        };
    };
    designData?: {
        _id?: string;
        thumbnails?: Media[];
        layersCount?: number;
    };
}