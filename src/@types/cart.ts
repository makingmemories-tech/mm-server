import { Types } from "mongoose";
import { Media } from "./media";
import { Pricing } from "./pricing";

export interface CartItem {
    _id?: Types.ObjectId;
    userId: Types.ObjectId;
    quantity?: number;
    customizedMedia?: Media[];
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