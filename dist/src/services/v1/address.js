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
        return await addresses_1.default.updateOne({ userId, _id: addressId, isDeleted: { $ne: true } }, {
            $set: {
                ...address,
            },
        });
    }
    async setDefaultAddress(userId, addressId) {
        await Promise.all([
            addresses_1.default.updateOne({ userId, _id: addressId, isDeleted: { $ne: true } }, {
                $set: {
                    isDefault: true,
                },
            }),
            addresses_1.default.updateMany({ userId, _id: { $ne: addressId }, isDeleted: { $ne: true } }, {
                $set: {
                    isDefault: false,
                },
            }),
        ]);
    }
    async getAddresses(userId, skip, limit, fetchDefault = false) {
        return await addresses_1.default.find({
            userId,
            ...(fetchDefault ? { isDefault: true } : {}),
            isDeleted: { $ne: true },
        }).skip(fetchDefault ? 0 : skip).limit(fetchDefault ? 1 : limit).lean();
    }
    async validateDefaultAddress(userId) {
        const defaultAddress = await addresses_1.default.exists({ userId, isDefault: true, isDeleted: { $ne: true } }).lean();
        if (!defaultAddress || !defaultAddress?._id) {
            throw new Error('Default address not found');
        }
        return defaultAddress?._id;
    }
    async softDeleteAddress(userId, addressId) {
        return await addresses_1.default.updateOne({ userId, _id: addressId, isDeleted: { $ne: true } }, {
            $set: {
                isDeleted: true,
            },
        });
    }
    async hardDeleteAddress(userId, addressId) {
        return await addresses_1.default.deleteOne({ userId, _id: addressId });
    }
}
exports.default = new AddressService();
