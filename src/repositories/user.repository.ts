import { IUser, User } from '@/models';
import { CreateUserDto } from './user.dto';

class UserRepository {
  findById(id: number): Promise<IUser | null> {
    return User.findOne({ telegramId: id }).exec();
  }

  create(dto: CreateUserDto) {
    return User.create(dto);
  }
}

export const userRepository = new UserRepository();
