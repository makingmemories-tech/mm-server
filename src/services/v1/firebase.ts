import FirebaseAdmin from "../../config/firebase";

class FirebaseService {
    async verifyIdToken(token: string) {
        return await FirebaseAdmin.auth().verifyIdToken(token);
    }

    async getUserByUid(uid: string) {
        return await FirebaseAdmin.auth().getUser(uid);
    }
}

export default new FirebaseService();