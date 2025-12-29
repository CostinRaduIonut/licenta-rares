import { Entity, PrimaryGeneratedColumn, Column, CreateDateColumn, ManyToOne } from 'typeorm';
import { User } from '../users/users.entity';

@Entity('orders')
export class Order {
  @PrimaryGeneratedColumn()
  id: number;

  @ManyToOne(() => User, (user) => user.id, { eager: true })
  user: User;

  @Column('jsonb')
  products: {
    productId: number;
    quantity: number;
    price: number;
  }[];

  @Column('decimal', { precision: 10, scale: 2 })
  total: number;

  @Column('jsonb')
  deliveryDetails: {
    firstName: string;
    lastName: string;
    email: string;
    phone: string;
    address: string;
    city: string;
    state: string;
    zip: string;
  };

  @Column({ default: 'card' })
  paymentMethod: string;

  @CreateDateColumn()
  createdAt: Date;
}
