import { Args, ID, Query, Resolver, ResolveReference } from '@nestjs/graphql';
import { UsersService } from './users.service';
import { User } from './users.entity';

@Resolver(() => User)
export class UsersResolver {
    constructor(private readonly usersService: UsersService) { }

    @Query(() => [User])
    users() {
        return this.usersService.findAll();
    }

    @Query(() => User)
    user(@Args('id', { type: () => ID }) id: string) {
        const user = this.usersService.findOne(id);
        if (!user) {
            throw new Error(`User with id ${id} not found`);
        }
        return user;
    }

    @ResolveReference()
    resolveReference(reference: { __typename: string; id: string }): User {
        const user = this.usersService.findOne(reference.id);
        if (!user) {
            throw new Error(`User with id ${reference.id} not found`);
        }
        return user;
    }
}
