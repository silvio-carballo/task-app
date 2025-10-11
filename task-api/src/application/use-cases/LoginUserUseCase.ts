import { UserRepository } from '../../domain/repositories/UserRepository';
import { User } from '../../domain/entities/User';

export class LoginUserUseCase {
  constructor(private userRepository: UserRepository) {}

  async execute(email: string): Promise<{ user: User; isNew: boolean }> {
    const existingUser = await this.userRepository.findByEmail(email);
    
    if (existingUser) {
      return { user: existingUser, isNew: false };
    }

    const newUser = await this.userRepository.create({ email });
    return { user: newUser, isNew: true };
  }
}