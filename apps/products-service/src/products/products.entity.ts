import { Directive, Field, ID, Int, ObjectType } from '@nestjs/graphql';

@ObjectType()
@Directive('@key(fields: "id")')
export class Product {
    @Field(() => ID)
    id: string;

    @Field()
    name: string;

    @Field(() => Int)
    price: number;
}
