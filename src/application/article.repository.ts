import type Article from "../domain/article.entity.js";

export const ARTICLE_REPOSITORY = Symbol("ArticleRepository");

export interface ArticleRepository {
	saveMany(articles: Article[]): Promise<void>;
	findAll(): Promise<Article[]>;
	findRecent(days: number): Promise<Article[]>;
	findAllPaginated(
		page: number,
		limit: number,
	): Promise<{
		data: Article[];
		total: number;
		page: number;
		limit: number;
	}>;
	findRecentPaginated(
		days: number,
		page: number,
		limit: number,
	): Promise<{
		data: Article[];
		total: number;
		page: number;
		limit: number;
	}>;
}
export default ArticleRepository;
