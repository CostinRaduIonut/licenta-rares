import { Injectable } from '@nestjs/common';
import { InjectRepository } from '@nestjs/typeorm';
import { Repository } from 'typeorm';
import { Products } from './product.entity';

@Injectable()
export class ProductsService {
  constructor(
    @InjectRepository(Products)
    private productsRepository: Repository<Products>,
  ) {}

  async create(productData: Partial<Products>): Promise<Products> {
    const product = this.productsRepository.create(productData);
    return this.productsRepository.save(product);
  }

  findAll(): Promise<Products[]> {
    return this.productsRepository.find();
  }
}
