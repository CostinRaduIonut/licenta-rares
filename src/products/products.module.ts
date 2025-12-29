import { Module } from '@nestjs/common';
import { ProductsService } from './products.service';
import { ProductsController } from './products.controller';
import { TypeOrmModule } from '@nestjs/typeorm';
import { Products } from './product.entity';
import { AuthModule } from 'src/auth/auth.module';
import { JwtGuard } from 'src/jwt/jwt.guard';
import { RolesGuard } from 'src/auth/roles.guard';

@Module({
  providers: [ProductsService, JwtGuard, RolesGuard],
  controllers: [ProductsController],
  imports: [TypeOrmModule.forFeature([Products]), AuthModule],
  exports: [ProductsService]

})
export class ProductsModule { }
