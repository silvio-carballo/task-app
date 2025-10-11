import { UserRepository } from '../../domain/repositories/UserRepository';
import { User, CreateUserData } from '../../domain/entities/User';
import FirebaseService from '../config/firebase';

export class FirestoreUserRepository implements UserRepository {
  private collection = 'users';
  private db = FirebaseService.getInstance().getFirestore();

  async findByEmail(email: string): Promise<User | null> {
    const snapshot = await this.db
      .collection(this.collection)
      .where('email', '==', email)
      .limit(1)
      .get();

    if (snapshot.empty) {
      return null;
    }

    return this.mapToUser(snapshot.docs[0]);
  }

  async create(data: CreateUserData): Promise<User> {
    const docRef = this.db.collection(this.collection).doc();
    const now = new Date();

    const user: User = {
      id: docRef.id,
      email: data.email,
      createdAt: now
    };
    await docRef.set({
      email: user.email,
      createdAt: now
    });

    return user;
  }

  private mapToUser(doc: FirebaseFirestore.DocumentSnapshot): User {
    const data = doc.data()!;
    return {
      id: doc.id,
      email: data.email,
      createdAt: data.createdAt.toDate()
    };
  }
}