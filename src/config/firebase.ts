import FirebaseAdmin from "firebase-admin";
import Env from "./env";

const serviceAccount = {
  type: Env.FIREBASE_TYPE,
  project_id: Env.FIREBASE_PROJECT_ID,
  private_key_id: Env.FIREBASE_PRIVATE_KEY_ID,
  private_key: Env.FIREBASE_PRIVATE_KEY?.replace(/\\n/g, '\n'),
  client_email: Env.FIREBASE_CLIENT_EMAIL,
  client_id: Env.FIREBASE_CLIENT_ID,
  auth_uri: Env.FIREBASE_AUTH_URI,
  token_uri: Env.FIREBASE_TOKEN_URI,
  auth_provider_x509_cert_url: Env.FIREBASE_AUTH_PROVIDER_X509_CERT_URL,
  client_x509_cert_url: Env.FIREBASE_CLIENT_X509_CERT_URL,
  universe_domain: Env.FIREBASE_UNIVERSE_DOMAIN,
};

FirebaseAdmin.initializeApp({
  credential: FirebaseAdmin.credential.cert(serviceAccount as FirebaseAdmin.ServiceAccount)
});

export default FirebaseAdmin;