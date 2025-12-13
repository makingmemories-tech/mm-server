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

    async getUserByEmail(email: string) {
        const user = await Users.findOne({ providerId: email }).lean();
        return {
            _id: user?._id,
            email: user?.providerId,
            password: user?.password,
            isAdmin: user?.isAdmin,
            firebaseUid: user?.firebaseUid,
        };
    }

    async getUserById(id: string) {
        const user = await Users.findById(id).lean();
        return {
            _id: user?._id,
            email: user?.providerId,
            password: user?.password,
            isAdmin: user?.isAdmin,
            firebaseUid: user?.firebaseUid,
        };
    }
}

export default new AuthService();