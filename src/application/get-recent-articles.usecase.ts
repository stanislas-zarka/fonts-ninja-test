import { Injectable, Inject } from '@nestjs/common';
import type Article from '../domain/article.entity.js';
import { ARTICLE_REPOSITORY, type ArticleRepository } from './article.repository.js';

interface RecentPagination {
  days: number;
  page: number;
  limit: number;
}

@Injectable()
export default class GetRecentArticlesUseCase {
  constructor(
    @Inject(ARTICLE_REPOSITORY) private readonly repo: ArticleRepository
  ) {}
  async execute({ days, page, limit }: RecentPagination): Promise<{
    data: Article[];
    total: number;
    page: number;
    limit: number;
  }> {
    return this.repo.findRecentPaginated(days, page, limit);
  }
}
