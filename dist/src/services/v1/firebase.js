"use strict";
var __importDefault = (this && this.__importDefault) || function (mod) {
    return (mod && mod.__esModule) ? mod : { "default": mod };
};
Object.defineProperty(exports, "__esModule", { value: true });
const firebase_1 = __importDefault(require("../../config/firebase"));
class FirebaseService {
    async verifyIdToken(token) {
        return await firebase_1.default.auth().verifyIdToken(token);
    }
    async getUserByUid(uid) {
        return await firebase_1.default.auth().getUser(uid);
    }
}
exports.default = new FirebaseService();
