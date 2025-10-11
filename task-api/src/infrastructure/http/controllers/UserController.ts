import { Request, Response } from 'express';
import { LoginUserUseCase } from '../../../application/use-cases/LoginUserUseCase';
import { UserResponseDTO } from '../../../application/dtos/UserDTO';
import { User } from '../../../domain/entities/User';

export class UserController {
  constructor(private loginUserUseCase: LoginUserUseCase) {}

  async login(req: Request, res: Response): Promise<void> {
    try {
      const { email } = req.body;

      if (!email) {
        res.status(400).json({ error: 'email is required' });
        return;
      }

      const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
      if (!emailRegex.test(email)) {
        res.status(400).json({ error: 'Invalid email format' });
        return;
      }

      const result = await this.loginUserUseCase.execute(email);

      res.status(200).json({
        user: this.mapToDTO(result.user),
        isNew: result.isNew
      });
    } catch (error) {
      res.status(500).json({ error: 'Internal server error' });
    }
  }
  private mapToDTO(user: User): UserResponseDTO {
    return {
      id: user.id,
      email: user.email,
      createdAt: user.createdAt.toISOString()
    };
  }
}