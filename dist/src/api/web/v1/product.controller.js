"use strict";
var __importDefault = (this && this.__importDefault) || function (mod) {
    return (mod && mod.__esModule) ? mod : { "default": mod };
};
Object.defineProperty(exports, "__esModule", { value: true });
const product_1 = __importDefault(require("../../../services/v1/product"));
const config_1 = __importDefault(require("../../../services/v1/config"));
const attribute_1 = __importDefault(require("../../../services/v1/attribute"));
class ProductController {
    async getProducts(req, res) {
        const { page = 1, limit = 10 } = req.query || {};
        const { categories, priceRange, sortBy, search, } = req.body || {};
        const configData = await config_1.default.getProductListingConfigForProcessing();
        if (!configData) {
            return res.status(404).json({
                message: 'Config not found',
            });
        }
        const filters = configData?.config?.filters;
        const sorting = configData?.config?.sorting;
        if (!filters || !sorting) {
            return res.status(400).json({
                message: 'Filters or sorting not found',
            });
        }
        const filterQuery = filters.reduce((acc, filter) => {
            if (filter.type === 'multi-select') {
                const categoryIds = Array.isArray(categories) ? categories : [categories];
                if (categories && categoryIds.length > 0) {
                    acc[filter.query.dbKey] = {
                        $in: categoryIds,
                    };
                }
            }
            else if (filter.type === 'range-slider') {
                const minPrice = priceRange?.min;
                const maxPrice = priceRange?.max;
                if (minPrice || maxPrice) {
                    if (minPrice) {
                        if (!acc[filter.query.dbKey])
                            acc[filter.query.dbKey] = {};
                        acc[filter.query.dbKey].$gte = minPrice;
                    }
                    if (maxPrice) {
                        if (!acc[filter.query.dbKey])
                            acc[filter.query.dbKey] = {};
                        acc[filter.query.dbKey].$lte = maxPrice;
                    }
                }
            }
            return acc;
        }, {});
        const sortQuery = sorting.options.reduce((acc, option) => {
            if (sortBy === option.value) {
                acc[option.sort.dbKey] = option.sort.order;
            }
            return acc;
        }, {});
        const result = await product_1.default.getPaginatedProducts(Number(page), Number(limit), {
            ...filterQuery,
            $or: [
                {
                    parentProductId: {
                        $exists: false,
                    },
                },
                {
                    parentProductId: null,
                },
            ],
            inventory: {
                $gt: 0,
            },
            isDeleted: false,
            ...(search ? { title: { $regex: search, $options: 'i' } } : {}),
        }, sortQuery);
        res.status(200).json({
            products: result?.data,
            pagination: result?.paginator,
        });
    }
    async getFeaturedProducts(req, res) {
        const result = await product_1.default.getFeaturedProducts();
        res.status(200).json({
            products: result,
        });
    }
    async getProductDetails(req, res) {
        const { productId } = req.params || {};
        const result = await product_1.default.getProductDetails(productId);
        const { inventory, ...restProductData } = result?.product || {};
        const variants = result?.variants;
        const attributes = await attribute_1.default.getAttributesByProductId(productId);
        res.status(200).json({
            product: {
                ...restProductData,
                ...((attributes && attributes?.length > 0) ? {} : {
                    inventory,
                }),
            },
            variants,
            attributes,
        });
    }
}
exports.default = new ProductController();
