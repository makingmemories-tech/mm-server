import { Address } from "../../@types/address";
import Addresses from "../../models/addresses";

class AddressService {
    async addAddress(userId: string, address: Address, isDefault?: boolean) {
        const newAddress = await (new Addresses({
            userId,
            ...address,
            isDefault: isDefault === true || isDefault === false ? isDefault : false,
        }).save());

        if (isDefault === true) {
            await Addresses.updateMany({ userId, _id: { $ne: newAddress._id } }, {
                $set: {
                    isDefault: false,
                },
            });
        }

        return newAddress;
    }

    async updateAddress(userId: string, addressId: string, address: Partial<Address>) {
        return await Addresses.updateOne({ userId, _id: addressId, isDeleted: { $ne: true } }, {
            $set: {
                ...address,
            },
        });
    }

    async setDefaultAddress(userId: string, addressId: string) {
        await Promise.all([
            Addresses.updateOne({ userId, _id: addressId, isDeleted: { $ne: true } }, {
                $set: {
                    isDefault: true,
                },
            }),
            Addresses.updateMany({ userId, _id: { $ne: addressId }, isDeleted: { $ne: true } }, {
                $set: {
                    isDefault: false,
                },
            }),
        ]);
    }

    async getAddresses(userId: string, skip: number, limit: number, fetchDefault: boolean = false) {
        return await Addresses.find({
            userId,
            ...(fetchDefault ? { isDefault: true } : {}),
            isDeleted: { $ne: true },
        }).skip(fetchDefault ? 0 : skip).limit(fetchDefault ? 1 : limit).lean();
    }

    async validateDefaultAddress(userId: string) {
        const defaultAddress = await Addresses.exists({ userId, isDefault: true, isDeleted: { $ne: true } }).lean();
        if (!defaultAddress || !defaultAddress?._id) {
            throw new Error('Default address not found');
        }
        return defaultAddress?._id;
    }

    async softDeleteAddress(userId: string, addressId: string) {
        return await Addresses.updateOne({ userId, _id: addressId, isDeleted: { $ne: true } }, {
            $set: {
                isDeleted: true,
            },
        });
    }

    async hardDeleteAddress(userId: string, addressId: string) {
        return await Addresses.deleteOne({ userId, _id: addressId });
    }
}

export default new AddressService();