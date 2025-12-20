"use strict";
var __importDefault = (this && this.__importDefault) || function (mod) {
    return (mod && mod.__esModule) ? mod : { "default": mod };
};
Object.defineProperty(exports, "__esModule", { value: true });
const firebase_admin_1 = __importDefault(require("firebase-admin"));
const env_1 = __importDefault(require("./env"));
const serviceAccount = {
    type: env_1.default.FIREBASE_TYPE,
    project_id: env_1.default.FIREBASE_PROJECT_ID,
    private_key_id: env_1.default.FIREBASE_PRIVATE_KEY_ID,
    private_key: env_1.default.FIREBASE_PRIVATE_KEY?.replace(/\\n/g, '\n'),
    client_email: env_1.default.FIREBASE_CLIENT_EMAIL,
    client_id: env_1.default.FIREBASE_CLIENT_ID,
    auth_uri: env_1.default.FIREBASE_AUTH_URI,
    token_uri: env_1.default.FIREBASE_TOKEN_URI,
    auth_provider_x509_cert_url: env_1.default.FIREBASE_AUTH_PROVIDER_X509_CERT_URL,
    client_x509_cert_url: env_1.default.FIREBASE_CLIENT_X509_CERT_URL,
    universe_domain: env_1.default.FIREBASE_UNIVERSE_DOMAIN,
};
firebase_admin_1.default.initializeApp({
    credential: firebase_admin_1.default.credential.cert(serviceAccount)
});
exports.default = firebase_admin_1.default;
