import { Parent, Query, ResolveField, Resolver } from '@nestjs/graphql';
import { OrdersService } from './orders.service';
import { Order } from './order.entity';
import { User } from './user.entity';
import { Product } from './product.entity';

@Resolver(() => Order)
export class OrdersResolver {
    constructor(private readonly ordersService: OrdersService) { }

    @Query(() => [Order])
    orders() {
        return this.ordersService.findAll();
    }

    @ResolveField(() => User)
    user(@Parent() order: Order): any {
        return { __typename: 'User', id: order.userId };
    }

    @ResolveField(() => [Product])
    products(@Parent() order: Order): any[] {
        return order.productIds.map((id) => ({ __typename: 'Product', id }));
    }
}
