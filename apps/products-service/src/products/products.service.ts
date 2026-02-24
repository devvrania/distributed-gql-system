import { Injectable } from '@nestjs/common';
import { Product } from './products.entity';

@Injectable()
export class ProductsService {
    private products: Product[] = [
        { id: '1', name: 'Laptop', price: 1200 },
        { id: '2', name: 'Mouse', price: 25 },
        { id: '3', name: 'Keyboard', price: 50 },
    ];

    findAll() {
        return this.products;
    }

    findOne(id: string) {
        return this.products.find((product) => product.id === id);
    }
}
