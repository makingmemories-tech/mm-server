import Designs from "../../models/designs";

class DesignService {
    async lockDesign(designId: string) {
        return await Designs.updateOne({
            _id: designId,
            isLocked: false,
        }, {
            $set: {
                isLocked: true,
            },
        });
    }

    async deleteDesign(designId: string) {
        return await Designs.updateOne({
            _id: designId,
        }, {
            $set: {
                isDeleted: true,
            },
        });
    }
}

export default new DesignService();