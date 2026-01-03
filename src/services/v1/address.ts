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
        return await Addresses.updateOne({ userId, _id: addressId }, {
            $set: {
                ...address,
            },
        });
    }

    async setDefaultAddress(userId: string, addressId: string) {
        await Promise.all([
            Addresses.updateOne({ userId, _id: addressId }, {
                $set: {
                    isDefault: true,
                },
            }),
            Addresses.updateMany({ userId, _id: { $ne: addressId } }, {
                $set: {
                    isDefault: false,
                },
            }),
        ]);
    }

    async getAddresses(userId: string, skip: number, limit: number) {
        return await Addresses.find({ userId }).skip(skip).limit(limit).lean();
    }

    async validateDefaultAddress(userId: string) {
        const defaultAddress = await Addresses.exists({ userId, isDefault: true }).lean();
        if (!defaultAddress || !defaultAddress?._id) {
            throw new Error('Default address not found');
        }
        return defaultAddress?._id;
    }
}

export default new AddressService();