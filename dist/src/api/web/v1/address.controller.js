"use strict";
var __importDefault = (this && this.__importDefault) || function (mod) {
    return (mod && mod.__esModule) ? mod : { "default": mod };
};
Object.defineProperty(exports, "__esModule", { value: true });
const mongoose_1 = require("mongoose");
const address_1 = require("./validations/address");
const address_2 = __importDefault(require("../../../services/v1/address"));
const payment_1 = __importDefault(require("../../../services/v1/payment"));
const order_1 = __importDefault(require("../../../services/v1/order"));
class AddressController {
    async addAddress(req, res) {
        const userId = req.user?._id;
        if (!userId || !mongoose_1.Types.ObjectId.isValid(userId)) {
            return res.status(401).json({
                message: 'Unauthorized',
            });
        }
        const validate = address_1.AddAddressValidation.safeParse(req.body);
        if (!validate.success) {
            return res.status(400).json({
                message: validate.error.message,
            });
        }
        const { name, phoneNumber, country, state, city, address, pincode, isDefault } = validate.data;
        await address_2.default.addAddress(userId, { name, phoneNumber, country, state, city, address, pincode }, isDefault);
        res.status(200).json({
            message: 'Address added successfully',
        });
    }
    async updateAddress(req, res) {
        const userId = req.user?._id;
        const addressId = req.params?.addressId;
        if (!userId || !mongoose_1.Types.ObjectId.isValid(userId)) {
            return res.status(401).json({
                message: 'Unauthorized',
            });
        }
        if (!addressId || !mongoose_1.Types.ObjectId.isValid(addressId)) {
            return res.status(400).json({
                message: 'Invalid address ID',
            });
        }
        const validate = address_1.UpdateAddressValidation.safeParse(req.body);
        if (!validate.success) {
            return res.status(400).json({
                message: validate.error.message,
            });
        }
        const { name, phoneNumber, country, state, city, address, pincode } = validate.data;
        await address_2.default.updateAddress(userId, addressId, { name, phoneNumber, country, state, city, address, pincode });
        res.status(200).json({
            message: 'Address updated successfully',
        });
    }
    async setDefaultAddress(req, res) {
        const userId = req.user?._id;
        const addressId = req.params?.addressId;
        if (!userId || !mongoose_1.Types.ObjectId.isValid(userId)) {
            return res.status(401).json({
                message: 'Unauthorized',
            });
        }
        if (!addressId || !mongoose_1.Types.ObjectId.isValid(addressId)) {
            return res.status(400).json({
                message: 'Invalid address ID',
            });
        }
        await address_2.default.setDefaultAddress(userId, addressId);
        res.status(200).json({
            message: 'Address set as default successfully',
        });
    }
    async getAddresses(req, res) {
        const userId = req.user?._id;
        if (!userId || !mongoose_1.Types.ObjectId.isValid(userId)) {
            return res.status(401).json({
                message: 'Unauthorized',
            });
        }
        let { limit = 15, page = 1, fetchDefault = false, } = req.query || {};
        const skip = (Number(page) - 1) * Number(limit);
        if (Number(limit) > 50)
            limit = 50;
        const addresses = await address_2.default.getAddresses(userId, skip, Number(limit) + 1, fetchDefault === 'true');
        const hasMore = addresses.length > Number(limit);
        const data = hasMore ? addresses.slice(0, Number(limit)) : addresses;
        res.status(200).json({
            data,
            hasMore,
        });
    }
    async deleteAddress(req, res) {
        const userId = req.user?._id;
        const addressId = req.params?.addressId;
        if (!userId || !mongoose_1.Types.ObjectId.isValid(userId)) {
            return res.status(401).json({
                message: 'Unauthorized',
            });
        }
        if (!addressId || !mongoose_1.Types.ObjectId.isValid(addressId)) {
            return res.status(400).json({
                message: 'Invalid address ID',
            });
        }
        const [paymentExists, orderExists] = await Promise.all([
            payment_1.default.validateAddressIdReference(addressId),
            order_1.default.validateAddressIdReference(addressId),
        ]);
        if (paymentExists || orderExists) {
            await address_2.default.softDeleteAddress(userId, addressId);
        }
        else {
            await address_2.default.hardDeleteAddress(userId, addressId);
        }
        res.status(200).json({
            message: 'Address deleted successfully',
        });
    }
}
exports.default = new AddressController();
