import {
  Controller,
  Get,
  Post,
  Body,
  UploadedFile,
  UseInterceptors,
  UseGuards,
  NotFoundException,
  Param,
  Put,
} from '@nestjs/common';
import { FileInterceptor } from '@nestjs/platform-express';
import { diskStorage } from 'multer';
import { extname } from 'path';
import { ProductsService } from './products.service';
import { Products } from './product.entity';
import { JwtGuard } from 'src/jwt/jwt.guard';
import { RolesGuard } from 'src/auth/roles.guard';
import { Role } from 'src/users/roles.enum';
import { Roles } from 'src/auth/roles.decorator';

@Controller('products')
export class ProductsController {
  constructor(private readonly productsService: ProductsService) { }

  @Post()
  @UseGuards(JwtGuard, RolesGuard)
  @Roles(Role.ADMIN)
  @UseInterceptors(
    FileInterceptor('image', {
      storage: diskStorage({
        destination: './uploads',
        filename: (req, file, cb) => {
          const uniqueSuffix =
            Date.now() + '-' + Math.round(Math.random() * 1e9);
          cb(null, `${uniqueSuffix}${extname(file.originalname)}`);
        },
      }),
    }),
  )
  async create(
    @Body() productData: Partial<Products>,
    @UploadedFile() file: Express.Multer.File,
  ): Promise<Products> {
    return this.productsService.create({
      ...productData,
      image: file?.filename,
    });
  }


  @Get()
  async findAll(): Promise<Products[]> {
    return this.productsService.findAll();
  }
  @Get(':id')
  async findOne(@Param('id') id: string): Promise<Products> {
    const product = await this.productsService.findById(Number(id));
    if (!product) {
      throw new NotFoundException(`Product with id ${id} not found`);
    }
    return product;
  }

  // endpoint nou pentru update la produs
  @Put(':id')
  @UseGuards(JwtGuard, RolesGuard)
  @Roles(Role.ADMIN)
  @UseInterceptors(
    FileInterceptor('image', {
      storage: diskStorage({
        destination: './uploads',
        filename: (req, file, cb) => {
          const uniqueSuffix = Date.now() + '-' + Math.round(Math.random() * 1e9);
          cb(null, `${uniqueSuffix}${extname(file.originalname)}`);
        },
      }),
    }),
  )
  async update(
    @Param('id') id: string,
    @Body() productData: Partial<Products>,
    @UploadedFile() file?: Express.Multer.File,
  ): Promise<Products> {
    if (file) {
      productData.image = file.filename;
    }
    const product = await this.productsService.update(Number(id), productData);
    if (!product) {
      throw new NotFoundException(`Product with id ${id} not found`);
    }
    return product;
  }

}
