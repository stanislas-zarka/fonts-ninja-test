import {
  Controller,
  DefaultValuePipe,
  Get,
  Inject,
  ParseIntPipe,
  Post,
  Query,
} from '@nestjs/common';
import type GetAllArticlesUseCase from '../application/get-all-articles.usecase.js';
import type GetRecentArticlesUseCase from '../application/get-recent-articles.usecase.js';
import type ScrapeAndSaveArticlesUseCase from '../application/scrape-and-save-articles.usecase.js';

@Controller()
export default class ArticlesController {
  constructor(
    @Inject('ScrapeAndSaveArticlesUseCase')
    private readonly scrapeAndSave: ScrapeAndSaveArticlesUseCase,
    @Inject('GetAllArticlesUseCase') private readonly getAll: GetAllArticlesUseCase,
    @Inject('GetRecentArticlesUseCase') private readonly getRecent: GetRecentArticlesUseCase,
  ) {}

  @Post('scrape')
  async scrape(): Promise<{ message: string }> {
    await this.scrapeAndSave.execute();
    return { message: 'Scraping done and articles saved.' };
  }

  @Get('articles')
  async findAll(
    @Query('page', new DefaultValuePipe(1), ParseIntPipe) page: number,
    @Query('limit', new DefaultValuePipe(20), ParseIntPipe) limit: number,
  ) {
    return this.getAll.execute({ page, limit });
  }

  @Get('articles/recent')
  async findRecent(
    @Query('days', new DefaultValuePipe(7), ParseIntPipe) days: number,
    @Query('page', new DefaultValuePipe(1), ParseIntPipe) page: number,
    @Query('limit', new DefaultValuePipe(20), ParseIntPipe) limit: number,
  ) {
    return this.getRecent.execute({ days, page, limit });
  }
}
