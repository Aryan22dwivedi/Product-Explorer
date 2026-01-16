import { Processor, WorkerHost } from '@nestjs/bullmq';
import { Job } from 'bullmq';
import { ScraperService } from './scraper.service';
import { InjectRepository } from '@nestjs/typeorm';
import { Product } from '../entities/product.entity';
import { Category } from '../entities/category.entity';
import { Repository } from 'typeorm';
import { Logger } from '@nestjs/common';

@Processor('scrape-queue') // The name of our queue
export class ScraperProcessor extends WorkerHost {
  private readonly logger = new Logger(ScraperProcessor.name);

  constructor(
    private readonly scraperService: ScraperService,
    @InjectRepository(Product)
    private productRepo: Repository<Product>,
    @InjectRepository(Category)
    private categoryRepo: Repository<Category>,
  ) {
    super();
  }

  async process(job: Job<{ categoryId: number; url: string }>) {
    this.logger.log(`Processing job ${job.id}: Scraping ${job.data.url}`);

    // 1. Run the Scraper (Crawler)
    const scrapedProducts = await this.scraperService.scrapeCategory(job.data.url);

    if (scrapedProducts.length === 0) {
      this.logger.warn(`No products found for ${job.data.url}`);
      return;
    }

    // 2. Find the Category in DB
    const category = await this.categoryRepo.findOneBy({ id: job.data.categoryId });
    if (!category) throw new Error('Category not found in DB');

    // 3. Save Products to DB
    for (const p of scrapedProducts) {
      // Check if product already exists to avoid duplicates
      const existing = await this.productRepo.findOneBy({ source_id: p.source_id });
      
      if (existing) {
        // Update existing (price/rating might have changed)
        await this.productRepo.update(existing.id, { 
            price: p.price, 
            rating: p.rating, 
            reviews_count: p.reviews_count 
        });
      } else {
        // Create new
        await this.productRepo.save(this.productRepo.create({ ...p, category }));
      }
    }

    this.logger.log(`✅ Job ${job.id} complete. Saved ${scrapedProducts.length} products.`);
  }
}