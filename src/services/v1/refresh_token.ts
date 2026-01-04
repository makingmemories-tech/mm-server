import RefreshToken from "../../models/refresh_token";

class RefreshTokenService {
    async validateRefreshToken(token: string, userId: string) {
        const refreshToken = await RefreshToken.findOne({ token, userId });
        if (!refreshToken) {
            return false;
        }
        return true;
    }

    async createRefreshToken(userId: string, token: string, expiresAt: Date) {
        return await RefreshToken.create({ userId, token, expiresAt });
    }

    async deleteRefreshToken(token: string, userId: string) {
        return await RefreshToken.deleteOne({ token, userId });
    }
}

export default new RefreshTokenService();