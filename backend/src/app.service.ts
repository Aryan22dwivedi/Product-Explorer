import { Injectable, Logger } from '@nestjs/common';
import { InjectRepository } from '@nestjs/typeorm';
import { Repository } from 'typeorm';
import { InjectQueue } from '@nestjs/bullmq'; // Import Queue Injector
import { Queue } from 'bullmq';               // Import Queue Type
import { Navigation } from './entities/navigation.entity';
import { Category } from './entities/category.entity';
import { Product } from './entities/product.entity';

@Injectable()
export class AppService {
  private readonly logger = new Logger(AppService.name);

  constructor(
    @InjectRepository(Navigation) private navRepo: Repository<Navigation>,
    @InjectRepository(Category) private categoryRepo: Repository<Category>,
    @InjectRepository(Product) private productRepo: Repository<Product>,
    @InjectQueue('scrape-queue') private scrapeQueue: Queue, // Inject the Queue
  ) {}

  async getNavigation() {
    return this.navRepo.find({ relations: ['categories'] });
  }

  async getCategory(slug: string) {
    const category = await this.categoryRepo.findOne({
      where: { slug },
      relations: ['products'],
      order: { products: { id: 'DESC' } } // Show newest products first
    });

    if (!category) return null;

    // 🧠 SMART SCRAPING LOGIC
    // 1. Is it empty? (Less than 3 products)
    const isEmpty = !category.products || category.products.length < 3;
    
    // 2. Is it stale? (Older than 24 hours)
    const isStale = !category.last_scraped_at || 
      (new Date().getTime() - new Date(category.last_scraped_at).getTime() > 1000 * 60 * 60 * 24);

    if (isEmpty || isStale) {
      if (!category.url) {
        this.logger.warn(`Cannot scrape ${category.title}: No URL configured.`);
      } else {
        this.logger.log(`🚀 TRIGGER: Queueing scrape for '${category.title}'...`);
        
        // Add job to background queue
        await this.scrapeQueue.add('scrape-job', {
          categoryId: category.id,
          url: category.url
        });
        
        // Update timestamp immediately to prevent double-queueing
        await this.categoryRepo.update(category.id, { last_scraped_at: new Date() });
      }
    }

    return category;
  }

  async getProduct(sourceId: string) {
    return this.productRepo.findOne({ where: { source_id: sourceId } });
  }
  
  async searchProducts(query: string, minPrice?: number, maxPrice?: number, minRating?: number) {
    const qb = this.productRepo.createQueryBuilder('product');

    // 1. Text Search (Title or Author) - Case Insensitive (ILIKE)
    if (query) {
      qb.where('(product.title ILIKE :query OR product.author ILIKE :query)', { query: `%${query}%` });
    }

    // 2. Filter by Price
    if (minPrice) {
      qb.andWhere('product.price >= :minPrice', { minPrice });
    }
    if (maxPrice) {
      qb.andWhere('product.price <= :maxPrice', { maxPrice });
    }

    // 3. Filter by Rating
    if (minRating) {
      qb.andWhere('product.rating >= :minRating', { minRating });
    }

    // Order by relevance (or just newest for now)
    qb.orderBy('product.id', 'DESC');

    return qb.getMany();
  }
}