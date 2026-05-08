import { Resolver, Query, Mutation, Args, Int } from '@nestjs/graphql';
import { UsersService } from './users.service';
import { User } from './entities/user.entity';
import { UpdateUserInput } from './dto/update-user.input';

@Resolver(() => User)
export class UsersResolver {
  constructor(private readonly usersService: UsersService) {}

  @Query(() => [User], { name: 'users', description: 'Get all users' })
  findAll(): User[] {
    return this.usersService.findAll();
  }

  @Query(() => User, { name: 'user', description: 'Get a single user by ID' })
  findOne(@Args('id', { type: () => Int }) id: number): User {
    return this.usersService.findOne(id);
  }

  @Mutation(() => User, { description: 'Update a user by ID' })
  updateUser(@Args('updateUserInput') updateUserInput: UpdateUserInput): User {
    return this.usersService.updateUser(updateUserInput);
  }
}
