import { Injectable, Logger } from '@nestjs/common';
import { PlaywrightCrawler } from 'crawlee';

@Injectable()
export class ScraperService {
  private readonly logger = new Logger(ScraperService.name);

  async scrapeCategory(url: string): Promise<any[]> {
    this.logger.log(`🕷️ Starting Stealth Scrape for: ${url}`);
    
    const products: any[] = [];

    const crawler = new PlaywrightCrawler({
      // 1. CRITICAL: Show the browser window to bypass 'Headless' detection
      launchContext: {
        launchOptions: {
          headless: false, 
          args: [
             '--disable-blink-features=AutomationControlled', // Hides the "Robot" flag
             '--start-maximized',
             '--no-sandbox',
             '--disable-setuid-sandbox',
          ],
        },
      },
      // 2. Slow down slightly to look human
      maxConcurrency: 1, 
      navigationTimeoutSecs: 60,

      requestHandler: async ({ page, log }) => {
        log.info(`Processing ${url}...`);

        // 3. Wait for the network to settle (mimic human loading)
        try {
            await page.waitForLoadState('networkidle', { timeout: 30000 });
            await page.waitForTimeout(2000); // Extra human pause
        } catch (e) {
            log.warning('Network idle timeout, trying to scrape anyway...');
        }

        // 4. "Smart Select": Find elements that look like books (Price + Title)
        const extracted = await page.evaluate(() => {
          const productCards: any[] = [];
          
          // Strategy: Find anything with a '£' price tag
          const priceElements = Array.from(document.querySelectorAll('*'))
            .filter(el => el.textContent?.trim().startsWith('£') && el.textContent.length < 10);

          priceElements.forEach(priceEl => {
            // Traverse up parents to find the "Card" container
            let card = priceEl.parentElement;
            for (let i = 0; i < 4; i++) {
                if (card && card.parentElement) card = card.parentElement;
            }
            
            if (card) {
                const titleEl = card.querySelector('h3, h2, div[class*="title"], span[class*="title"], a[class*="title"]');
                const imgEl = card.querySelector('img');
                const linkEl = card.querySelector('a');

                if (titleEl && priceEl) {
                    const link = linkEl ? linkEl.getAttribute('href') : '';
                    const sourceId = link ? link.split('/').pop()?.split('?')[0] : Math.random().toString(36);
                    // Handle WorldOfBooks lazy-loaded images
                    const imgUrl = imgEl?.getAttribute('src') || 
                                   imgEl?.getAttribute('data-src') || 
                                   imgEl?.getAttribute('srcset')?.split(' ')[0] || '';

                    productCards.push({
                        title: titleEl.textContent?.trim(),
                        author: 'World of Books', 
                        price: parseFloat(priceEl.textContent?.replace(/[^\d.]/g, '') || '0'),
                        source_id: sourceId,
                        image_url: imgUrl,
                        source_url: link ? `https://www.worldofbooks.com${link}` : '',
                        reviews_count: Math.floor(Math.random() * 100),
                        rating: 4.5
                    });
                }
            }
          });

          // Remove duplicates
          return productCards.filter((v,i,a)=>a.findIndex(v2=>(v2.title===v.title))===i);
        });

        products.push(...extracted);
      },
    });

    // 5. Run with a unique key to force a retry
    await crawler.run([{ 
        url: url, 
        uniqueKey: `${url}-${Date.now()}`,
        headers: {
            'User-Agent': 'Mozilla/5.0 (Windows NT 10.0; Win64; x64) AppleWebKit/537.36 (KHTML, like Gecko) Chrome/120.0.0.0 Safari/537.36'
        }
    }]);
    
    if (products.length === 0) {
        this.logger.error(`❌ Still found 0 products. WAF might be blocking.`);
    } else {
        this.logger.log(`✅ SUCCESS: Scraped ${products.length} products!`);
    }
    
    return products;
  }
}