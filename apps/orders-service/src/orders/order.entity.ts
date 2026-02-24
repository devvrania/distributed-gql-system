import { Field, ID, ObjectType } from '@nestjs/graphql';
import { User } from './user.entity';
import { Product } from './product.entity';

@ObjectType()
export class Order {
    @Field(() => ID)
    id: string;

    @Field(() => ID)
    userId: string;

    @Field(() => [ID])
    productIds: string[];

    @Field(() => User)
    user?: User;

    @Field(() => [Product])
    products?: Product[];
}
