import { Types } from "mongoose";
import { Pricing } from "./pricing";

export interface CartItem {
    _id?: Types.ObjectId;
    userId: Types.ObjectId;
    quantity?: number;
    designId?: Types.ObjectId;
    productData?: {
        _id?: string;
        categoryId?: string;
        priceDetails?: Pricing;
        tax?: {
            taxType?: string;
            taxValue?: number;
        };
    };
}