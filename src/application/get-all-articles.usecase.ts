import { Injectable, Inject } from '@nestjs/common';
import type Article from '../domain/article.entity.js';
import { ARTICLE_REPOSITORY, type ArticleRepository } from './article.repository.js';

interface Pagination {
  page: number;
  limit: number;
}

@Injectable()
export default class GetAllArticlesUseCase {
  constructor(
    @Inject(ARTICLE_REPOSITORY) private readonly repo: ArticleRepository
  ) {}
  async execute({ page, limit }: Pagination): Promise<{
    data: Article[];
    total: number;
    page: number;
    limit: number;
  }> {
    return this.repo.findAllPaginated(page, limit);
  }
}
