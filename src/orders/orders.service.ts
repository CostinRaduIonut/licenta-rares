import { Injectable } from '@nestjs/common';
import { InjectRepository } from '@nestjs/typeorm';
import { Repository } from 'typeorm';
import { Order } from './order.entity';

@Injectable()
export class OrdersService {
    constructor(
        @InjectRepository(Order)
        private ordersRepo: Repository<Order>,
    ) { }

    async create(orderData: any) {
        const order = this.ordersRepo.create(orderData);
        return this.ordersRepo.save(order);
    }

    async findAll() {
        return this.ordersRepo.find({ order: { createdAt: 'DESC' } });
    }

    async findByUser(userId: number) {
        return this.ordersRepo.find({
            where: { user: { id: userId } },
            order: { createdAt: 'DESC' },
        });
    }
    async getMonthlySales() {
        const result = await this.ordersRepo
            .createQueryBuilder('orders')
            .select("TO_CHAR(orders.createdAt, 'YYYY-MM')", 'month_key')
            .addSelect("TO_CHAR(orders.createdAt, 'Month')", 'month_name')
            .addSelect('SUM(orders.total)', 'totalSales')
            .groupBy('month_key')
            .addGroupBy('month_name')
            .orderBy('month_key', 'ASC')
            .getRawMany();

        return result.map((r) => ({
            month: r.month_name.trim(),
            totalSales: Number(r.totalSales),
        }));
    }
}
