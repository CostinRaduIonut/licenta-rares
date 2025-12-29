import { Injectable, NotFoundException } from '@nestjs/common';
import { InjectRepository } from '@nestjs/typeorm';
import { In, Repository } from 'typeorm';
import { Products } from './product.entity';

@Injectable()
export class ProductsService {
  constructor(
    @InjectRepository(Products)
    private readonly productsRepository: Repository<Products>,
  ) { }

  async create(productData: Partial<Products>): Promise<Products> {
    const product = this.productsRepository.create(productData);
    return this.productsRepository.save(product);
  }

  async findAll(): Promise<Products[]> {
    return this.productsRepository.find();
  }
  async findById(id: number): Promise<Products | null> {
    return this.productsRepository.findOneBy({ id });
  }
 async findByIds(ids: number[]): Promise<Products[]> {
    return this.productsRepository.find({
      where: { id: In(ids) },
    });
  }

  async update(id: number, data: Partial<Products>): Promise<Products> {
  await this.productsRepository.update(id, data);
  const product = await this.productsRepository.findOneBy({ id });
  if (!product) {
    throw new NotFoundException(`Product with id ${id} not found`);
  }
  return product;
}

}
