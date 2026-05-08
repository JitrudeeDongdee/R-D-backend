import { Injectable, NotFoundException } from '@nestjs/common';
import { UpdateUserInput } from './dto/update-user.input';
import { User } from './entities/user.entity';

const mockUsers: User[] = require('../../mock-data.json');

@Injectable()
export class UsersService {
  private users: User[] = mockUsers.map((u) => ({ ...u }));

  findAll(): User[] {
    return this.users;
  }

  findOne(id: number): User {
    const user = this.users.find((u) => u.id === id);
    if (!user) {
      throw new NotFoundException(`User with id ${id} not found`);
    }
    return user;
  }

  updateUser(updateUserInput: UpdateUserInput): User {
    const index = this.users.findIndex((u) => u.id === updateUserInput.id);
    if (index === -1) {
      throw new NotFoundException(`User with id ${updateUserInput.id} not found`);
    }

    const updatedUser: User = {
      ...this.users[index],
      ...updateUserInput,
      updatedAt: new Date().toISOString(),
    };

    this.users[index] = updatedUser;
    return updatedUser;
  }
}
