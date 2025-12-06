import { hash, compare } from 'bcryptjs';

import logger from '../utils/logger';

class PasswordService {
  private readonly saltRounds: number;

  constructor(saltRounds = 10) {
    this.saltRounds = saltRounds;
  }

  public async hashPassword(password: string): Promise<string> {
    try {
      const hashString = await hash(password, this.saltRounds);
      return hashString;
    } catch (error) {
      logger.error(error);
      throw new Error('Error hashing password');
    }
  }

  public async comparePassword(password: string, hash: string): Promise<boolean> {
    try {
      const match = await compare(password, hash);
      return match;
    } catch (error) {
      logger.error(error);
      throw new Error('Error comparing password');
    }
  }
}

export default new PasswordService();
