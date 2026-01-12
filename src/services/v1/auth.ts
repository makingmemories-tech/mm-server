import { Media } from "../../@types/media";
import { PROVIDER_TYPES } from "../../constants/user";
import Users from "../../models/users";
import bcrypt from 'bcrypt';

class AuthService {
    async createUser(email: string, password: string) {
        const hashedPassword = await bcrypt.hash(password, await bcrypt.genSalt());
        const user = await (new Users({
            providerId: email,
            providerType: PROVIDER_TYPES.EMAIL,
            password: hashedPassword,
        })).save();
        return user;
    }

    async createSocialUser(email: string, providerType: string, isProviderVerified: boolean, avatarUrl?: Media, firebaseUid?: string) {
        const user = await (new Users({
            providerId: email,
            providerType: providerType,
            isProviderVerified,
            avatarUrl,
            firebaseUid,
        })).save();
        
        return user;
    }

    async getUserByEmailAndProviderType(email: string, providerType: string) {
        const user = await Users.findOne({ providerId: email, providerType: providerType }).lean();
        if (!user) return null;
        return {
            _id: user?._id,
            email: user?.providerId,
            password: user?.password,
            isAdmin: user?.isAdmin,
            firebaseUid: user?.firebaseUid,
            avatarUrl: user?.avatarUrl,
            isProviderVerified: user?.isProviderVerified,
            providerType: user?.providerType,
        };
    }

    async getUserByEmail(email: string) {
        const user = await Users.findOne({ providerId: email }).lean();
        if (!user) return null;
        return {
            _id: user?._id,
            email: user?.providerId,
            password: user?.password,
            isAdmin: user?.isAdmin,
            firebaseUid: user?.firebaseUid,
            avatarUrl: user?.avatarUrl,
            isProviderVerified: user?.isProviderVerified,
            providerType: user?.providerType,
        };
    }

    async getUserById(id: string) {
        const user = await Users.findById(id).lean();
        if (!user) return null;
        return {
            _id: user?._id,
            email: user?.providerId,
            password: user?.password,
            isAdmin: user?.isAdmin,
            firebaseUid: user?.firebaseUid,
            providerType: user?.providerType,
            avatarUrl: user?.avatarUrl,
            isProviderVerified: user?.isProviderVerified,
        };
    }

    async getUsers(page: number, limit: number, filterQuery?: any) {
        const response = await Users.paginate((filterQuery || {}), {
            page,
            limit,
            lean: true,
        });
        return response;
    }
}

export default new AuthService();