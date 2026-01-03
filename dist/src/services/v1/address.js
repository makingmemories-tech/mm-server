"use strict";
var __importDefault = (this && this.__importDefault) || function (mod) {
    return (mod && mod.__esModule) ? mod : { "default": mod };
};
Object.defineProperty(exports, "__esModule", { value: true });
const addresses_1 = __importDefault(require("../../models/addresses"));
class AddressService {
    async addAddress(userId, address, isDefault) {
        const newAddress = await (new addresses_1.default({
            userId,
            ...address,
            isDefault: isDefault === true || isDefault === false ? isDefault : false,
        }).save());
        if (isDefault === true) {
            await addresses_1.default.updateMany({ userId, _id: { $ne: newAddress._id } }, {
                $set: {
                    isDefault: false,
                },
            });
        }
        return newAddress;
    }
    async updateAddress(userId, addressId, address) {
        return await addresses_1.default.updateOne({ userId, _id: addressId }, {
            $set: {
                ...address,
            },
        });
    }
    async setDefaultAddress(userId, addressId) {
        await Promise.all([
            addresses_1.default.updateOne({ userId, _id: addressId }, {
                $set: {
                    isDefault: true,
                },
            }),
            addresses_1.default.updateMany({ userId, _id: { $ne: addressId } }, {
                $set: {
                    isDefault: false,
                },
            }),
        ]);
    }
    async getAddresses(userId, skip, limit) {
        return await addresses_1.default.find({ userId }).skip(skip).limit(limit).lean();
    }
    async validateDefaultAddress(userId) {
        const defaultAddress = await addresses_1.default.exists({ userId, isDefault: true }).lean();
        if (!defaultAddress || !defaultAddress?._id) {
            throw new Error('Default address not found');
        }
        return defaultAddress?._id;
    }
}
exports.default = new AddressService();
