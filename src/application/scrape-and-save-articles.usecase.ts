import { Inject, Injectable } from '@nestjs/common';
import ScraperService from '../infrastructure/scraper.service.js';
import { ARTICLE_REPOSITORY, type ArticleRepository } from './article.repository.js';

@Injectable()
export default class ScrapeAndSaveArticlesUseCase {
  constructor(
    private readonly scraperService: ScraperService,
    @Inject(ARTICLE_REPOSITORY) private readonly articleRepository: ArticleRepository,
  ) {}

  async execute(): Promise<void> {
    const articles = await this.scraperService.scrapeHackerNews();
    await this.articleRepository.saveMany(articles);
  }
}
