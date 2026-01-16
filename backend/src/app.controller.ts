import { Controller, Get, Param, NotFoundException, Query } from '@nestjs/common';
import { AppService } from './app.service';
@Controller('api') // All endpoints will start with /api
export class AppController {
  constructor(private readonly appService: AppService) {}

  @Get('navigation')
  async getNavigation() {
    return this.appService.getNavigation();
  }

  @Get('categories/:slug')
  async getCategory(@Param('slug') slug: string) {
    const category = await this.appService.getCategory(slug);
    if (!category) {
      // In the future: Trigger Scraper here if not found!
      throw new NotFoundException('Category not found');
    }
    return category;
  }
  
  @Get('search')
  async searchProducts(
    @Query('q') q?: string,
    @Query('minPrice') minPrice?: string,
    @Query('maxPrice') maxPrice?: string,
    @Query('minRating') minRating?: string,
  ) {
    // Convert strings to numbers (using +)
    return this.appService.searchProducts(
      q || '',
      minPrice ? +minPrice : undefined,
      maxPrice ? +maxPrice : undefined,
      minRating ? +minRating : undefined,
    );
  }

  @Get('products/:id')
  async getProduct(@Param('id') id: string) {
    const product = await this.appService.getProduct(id);
    if (!product) throw new NotFoundException('Product not found');
    return product;
  }
}