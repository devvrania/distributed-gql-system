import { Args, ID, Query, Resolver, ResolveReference } from '@nestjs/graphql';
import { ProductsService } from './products.service';
import { Product } from './products.entity';

@Resolver(() => Product)
export class ProductsResolver {
    constructor(private readonly productsService: ProductsService) { }

    @Query(() => [Product])
    products() {
        return this.productsService.findAll();
    }

    @Query(() => Product)
    product(@Args('id', { type: () => ID }) id: string) {
        const product = this.productsService.findOne(id);
        if (!product) {
            throw new Error(`Product with id ${id} not found`);
        }
        return product;
    }

    @ResolveReference()
    resolveReference(reference: { __typename: string; id: string }): Product {
        const product = this.productsService.findOne(reference.id);
        if (!product) {
            throw new Error(`Product with id ${reference.id} not found`);
        }
        return product;
    }
}
