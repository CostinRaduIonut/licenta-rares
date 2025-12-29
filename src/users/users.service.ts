import { Injectable, NotFoundException } from '@nestjs/common';
import { InjectRepository } from '@nestjs/typeorm';
import { MoreThan, Repository } from 'typeorm';
import { User } from './users.entity';

@Injectable()
export class UsersService {
  constructor(
    @InjectRepository(User)
    private readonly userRepository: Repository<User>,
  ) { }

  async create(data: Partial<User>): Promise<User> {
    return this.userRepository.save(data);
  }

  async findByEmail(email: string): Promise<User | null> {
    return this.userRepository.findOne({ where: { email } });
  }
  async findById(id: number): Promise<User | null> {
    return await this.userRepository.findOne({ where: { id } });
  }
  async findAll(): Promise<User[]> {
    return this.userRepository.find();
  }
  async updatePassword(userId: number, hashedPassword: string): Promise<void> {
    const user = await this.findById(userId);
    if (!user) throw new NotFoundException('User not found');
    user.password = hashedPassword;
    await this.userRepository.save(user);
  }
  async updatebyId(id: number, updateData: Partial<User>) {
    await this.userRepository.update(id, updateData);
    return this.userRepository.findOneBy({ id });
  }
  async update(user: User): Promise<User> {
    return this.userRepository.save(user);
  }

   async countAll(): Promise<number> {
    return this.userRepository.count();
  }

  async countNewThisMonth(): Promise<number> {
    const startOfMonth = new Date();
    startOfMonth.setDate(1);
    startOfMonth.setHours(0, 0, 0, 0);

    return this.userRepository.count({
      where: { createdAt: MoreThan(startOfMonth) },
    });
  }
}