import Fonts from "../../models/fonts";

class FontsService {
    async getPaginatedFonts(page: number, limit: number, filterQuery: any = {}) {
        const fonts = await Fonts.paginate(filterQuery, {
            page,
            limit,
            lean: true,
            sort: {
                createdAt: -1,
            },
            projection: {
                family: 1,
                variants: 1,
                createdAt: 1,
                updatedAt: 1,
            },
        });
        return fonts;
    }
}

export default new FontsService();