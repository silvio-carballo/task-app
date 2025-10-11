import * as admin from 'firebase-admin';
import * as path from 'path';

class FirebaseService {
  private static instance: FirebaseService;
  private db: admin.firestore.Firestore;

  private constructor() {
    if (!admin.apps.length) {
      if (process.env.NODE_ENV === 'production') {
        admin.initializeApp();
      } else {
        try {
          const serviceAccountPath = path.join(__dirname, '../../../serviceAccountKey.json');
          const serviceAccount = require(serviceAccountPath);
          admin.initializeApp({
            credential: admin.credential.cert(serviceAccount)
          });
          console.log('✅ Firebase initialized with service account');
        } catch (error) {
          console.log('⚠️ Service account not found, using default credentials');
          admin.initializeApp();
        }
      }
    }
    this.db = admin.firestore();
  }

  public static getInstance(): FirebaseService {
    if (!FirebaseService.instance) {
      FirebaseService.instance = new FirebaseService();
    }
    return FirebaseService.instance;
  }

  public getFirestore(): admin.firestore.Firestore {
    return this.db;
  }
}

export default FirebaseService;