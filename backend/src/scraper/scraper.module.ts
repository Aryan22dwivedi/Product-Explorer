import { Module } from '@nestjs/common';
import { BullModule } from '@nestjs/bullmq';
import { TypeOrmModule } from '@nestjs/typeorm';
import { ScraperService } from './scraper.service';
import { ScraperProcessor } from './scraper.processor';
import { Product } from '../entities/product.entity';
import { Category } from '../entities/category.entity';

@Module({
  imports: [
    // 1. Setup the Queue
    BullModule.registerQueue({
      name: 'scrape-queue',
    }),
    // 2. Allow access to DB tables
    TypeOrmModule.forFeature([Product, Category]),
  ],
  providers: [ScraperService, ScraperProcessor],
  exports: [ScraperService, BullModule], // Export Queue so Controller can add jobs
})
export class ScraperModule {}