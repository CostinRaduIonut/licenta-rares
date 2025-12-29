import { Controller, Post, Body, UseGuards, Req, BadRequestException, Get } from '@nestjs/common';
import { OrdersService } from './orders.service';

import { UsersService } from '../users/users.service';
import { ProductsService } from 'src/products/products.service';

@Controller('orders')
export class OrdersController {
    constructor(
        private readonly ordersService: OrdersService,
        private readonly usersService: UsersService,
        private readonly productsService: ProductsService,
    ) { }

    @Post()
    async createOrder(@Body() body: any, @Req() req: any) {
        try {
            const userId = body.userId || req.user?.id;

            if (!userId) {
                throw new BadRequestException('ID-ul utilizatorului lipsește.');
            }
            const user = await this.usersService.findById(userId);
            if (!user) {
                throw new BadRequestException('Utilizatorul nu a fost găsit.');
            }
            const orderData = {
                user,
                products: body.products.map((p: any) => ({
                    productId: p.productId,
                    quantity: p.quantity,
                    price: p.price,
                })),
                total: body.total,
                deliveryDetails: body.deliveryDetails,
                paymentMethod: body.paymentMethod || 'card',
            };


            const order = await this.ordersService.create(orderData);
            return { message: 'Comanda a fost creată cu succes', order };
        } catch (err) {
            console.error('Eroare la crearea comenzii:', err);
            throw new BadRequestException('Eroare la procesarea comenzii.');
        }
    }
    @Get('sales-stats')
    async getSalesStats() {
        return this.ordersService.getMonthlySales();
    }
    @Get('all')
    async getAllOrders() {
        const orders = await this.ordersService.findAll();

        const allProductIds = Array.from(
            new Set(orders.flatMap(order => order.products.map(p => p.productId))),
        );

        const products = await this.productsService.findByIds(allProductIds);

        return orders.map(order => ({
            id: order.id,
            products: order.products.map(p => {
                const product = products.find(prod => prod.id === p.productId);
                return {
                    name: product?.denumireProdus||'Unknown',
                    quantity: p.quantity,
                    price: p.price,
                };
            }),
            paymentMethod: order.paymentMethod,
            createdAt: order.createdAt,
        }));
    }
}
