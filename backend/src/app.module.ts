// backend/src/app.module.ts
import { Module, OnModuleInit } from '@nestjs/common';
import { TypeOrmModule } from '@nestjs/typeorm';
import { InjectDataSource } from '@nestjs/typeorm';
import { DataSource } from 'typeorm';
import * as fs from 'fs';
import * as path from 'path';

import { Navigation } from './entities/navigation.entity';
import { Category } from './entities/category.entity';
import { Product } from './entities/product.entity';
import { AppController } from './app.controller';
import { AppService } from './app.service';
import { ScraperModule } from './scraper/scraper.module';
import { BullModule } from '@nestjs/bullmq';
@Module({
  imports: [
    TypeOrmModule.forRoot({
      type: 'postgres',
      host: 'localhost',
      port: 5432,
      username: 'admin',
      password: 'adminpassword',
      database: 'product_explorer',
      entities: [Navigation, Category, Product],
      synchronize: true,
    }),
    BullModule.forRoot({
      connection: {
        host: 'localhost',
        port: 6379,
      },
    }),
    
    TypeOrmModule.forFeature([Navigation, Category, Product]),
    ScraperModule,
  ],
  controllers: [AppController],
  providers: [AppService],
})
export class AppModule implements OnModuleInit {
  constructor(@InjectDataSource() private dataSource: DataSource) {}

  async onModuleInit() {
    await this.seedData();
  }

  private async seedData() {
    const navRepo = this.dataSource.getRepository(Navigation);
    const catRepo = this.dataSource.getRepository(Category);
    const prodRepo = this.dataSource.getRepository(Product);

    if ((await navRepo.count()) > 0) return; // Skip if data exists

    console.log('🌱 Seeding database...');
    const seedPath = path.join(process.cwd(), 'seed-data.json');
    const data = JSON.parse(fs.readFileSync(seedPath, 'utf-8'));

    // Map to track JSON ID -> Real DB Entity
    const navMap = new Map();
    const catMap = new Map();

    // 1. Insert Navigation
    for (const navData of data.navigation) {
      const savedNav = await navRepo.save(navRepo.create(navData));
      navMap.set(navData.id, savedNav); // Map JSON ID (1) to Real ID
    }

    // 2. Insert Categories
    for (const catData of data.categories) {
      const parentNav = navMap.get(catData.navigation_id);
      if (parentNav) {
        // Remove the hardcoded ID so Postgres generates a new one
        const { id, ...rest } = catData; 
        const savedCat = await catRepo.save(catRepo.create({ ...rest, navigation: parentNav }));
        catMap.set(catData.id, savedCat); // Map JSON ID (101) to Real ID
      }
    }

    // 3. Insert Products
    for (const prodData of data.products) {
      const parentCat = catMap.get(prodData.category_id); // Look up using Map
      if (parentCat) {
        const { id, ...rest } = prodData;
        await prodRepo.save(prodRepo.create({ ...rest, category: parentCat }));
      }
    }

    console.log('✅ Database seeded successfully with correct relationships!');
  }
}