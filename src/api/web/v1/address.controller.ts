import { Request, Response } from "express";
import { Types } from "mongoose";
import { AddAddressValidation, UpdateAddressValidation } from "./validations/address";
import AddressService from "../../../services/v1/address";
import PaymentService from "../../../services/v1/payment";
import OrderService from "../../../services/v1/order";

class AddressController {
    async addAddress(req: Request, res: Response) {
        const userId = req.user?._id;
        if (!userId || !Types.ObjectId.isValid(userId)) {
            return res.status(401).json({
                message: 'Unauthorized',
            });
        }

        const validate = AddAddressValidation.safeParse(req.body);
        if (!validate.success) {
            return res.status(400).json({
                message: validate.error.message,
            });
        }
        const { name, phoneNumber, country, state, city, address, pincode, isDefault } = validate.data;

        await AddressService.addAddress(userId, { name, phoneNumber, country, state, city, address, pincode }, isDefault);

        res.status(200).json({
            message: 'Address added successfully',
        });
    }

    async updateAddress(req: Request, res: Response) {
        const userId = req.user?._id;
        const addressId = req.params?.addressId;
        if (!userId || !Types.ObjectId.isValid(userId)) {
            return res.status(401).json({
                message: 'Unauthorized',
            });
        }

        if (!addressId || !Types.ObjectId.isValid(addressId)) {
            return res.status(400).json({
                message: 'Invalid address ID',
            });
        }

        const validate = UpdateAddressValidation.safeParse(req.body);
        if (!validate.success) {
            return res.status(400).json({
                message: validate.error.message,
            });
        }
        const { name, phoneNumber, country, state, city, address, pincode } = validate.data;

        await AddressService.updateAddress(userId, addressId, { name, phoneNumber, country, state, city, address, pincode });

        res.status(200).json({
            message: 'Address updated successfully',
        });
    }

    async setDefaultAddress(req: Request, res: Response) {
        const userId = req.user?._id;
        const addressId = req.params?.addressId;
        if (!userId || !Types.ObjectId.isValid(userId)) {
            return res.status(401).json({
                message: 'Unauthorized',
            });
        }
        
        if (!addressId || !Types.ObjectId.isValid(addressId)) {
            return res.status(400).json({
                message: 'Invalid address ID',
            });
        }

        await AddressService.setDefaultAddress(userId, addressId);

        res.status(200).json({
            message: 'Address set as default successfully',
        });
    }

    async getAddresses(req: Request, res: Response) {
        const userId = req.user?._id;
        if (!userId || !Types.ObjectId.isValid(userId)) {
            return res.status(401).json({
                message: 'Unauthorized',
            });
        }

        let {
            limit = 15,
            page = 1,
            fetchDefault = false,
        } = req.query || {};

        const skip = (Number(page) - 1) * Number(limit);
        if (Number(limit) > 50) limit = 50;

        const addresses = await AddressService.getAddresses(userId, skip, Number(limit) + 1, fetchDefault === 'true');

        const hasMore = addresses.length > Number(limit);
        const data = hasMore ? addresses.slice(0, Number(limit)) : addresses;

        res.status(200).json({
            data,
            hasMore,
        });
    }

    async deleteAddress(req: Request, res: Response) {
        const userId = req.user?._id;
        const addressId = req.params?.addressId;
        if (!userId || !Types.ObjectId.isValid(userId)) {
            return res.status(401).json({
                message: 'Unauthorized',
            });
        }
        if (!addressId || !Types.ObjectId.isValid(addressId)) {
            return res.status(400).json({
                message: 'Invalid address ID',
            });
        }

        const [paymentExists, orderExists] = await Promise.all([
            PaymentService.validateAddressIdReference(addressId),
            OrderService.validateAddressIdReference(addressId),
        ]);

        if (paymentExists || orderExists) {
            await AddressService.softDeleteAddress(userId, addressId);
        } else {
            await AddressService.hardDeleteAddress(userId, addressId);
        }

        res.status(200).json({
            message: 'Address deleted successfully',
        });
    }
}

export default new AddressController();