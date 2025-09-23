import { jest } from "@jest/globals";
import type Article from "../domain/article.entity";
import type ArticleRepository from "./article.repository";
import GetAllArticlesUseCase from "./get-all-articles.usecase";

describe("GetAllArticlesUseCase", () => {
	let repo: jest.Mocked<ArticleRepository>;
	let useCase: GetAllArticlesUseCase;

	beforeEach(() => {
		repo = {
			findAllPaginated: jest.fn(),
			findRecentPaginated: jest.fn(),
			findAll: jest.fn(),
			findRecent: jest.fn(),
			saveMany: jest.fn(),
		};
		useCase = new GetAllArticlesUseCase(repo);
	});

	it("should return paginated articles", async () => {
		const articles: Article[] = [
			{
				id: 1,
				title: "A",
				url: "url",
				publicationDate: new Date(),
				source: "src",
			},
		];
		repo.findAllPaginated.mockResolvedValue({
			data: articles,
			total: 1,
			page: 1,
			limit: 10,
		});
		const result = await useCase.execute({ page: 1, limit: 10 });
		expect(result.data).toEqual(articles);
		expect(result.total).toBe(1);
		expect(repo.findAllPaginated).toHaveBeenCalledWith(1, 10);
	});
});
