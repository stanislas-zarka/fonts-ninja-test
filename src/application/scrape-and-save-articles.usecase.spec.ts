import { jest } from "@jest/globals";
import Article from "../domain/article.entity";
import type ArticleRepository from "./article.repository";
import ScrapeAndSaveArticlesUseCase from "./scrape-and-save-articles.usecase";

type ScraperMock = {
	scrapeHackerNews: jest.MockedFunction<() => Promise<Article[]>>;
};
const mockScraperService = (): ScraperMock => ({
	scrapeHackerNews: jest.fn<() => Promise<Article[]>>(),
});

describe("ScrapeAndSaveArticlesUseCase", () => {
	let repo: jest.Mocked<ArticleRepository>;
	let scraper: ReturnType<typeof mockScraperService>;
	let useCase: ScrapeAndSaveArticlesUseCase;

	beforeEach(() => {
		repo = {
			findAllPaginated: jest.fn(),
			findRecentPaginated: jest.fn(),
			findAll: jest.fn(),
			findRecent: jest.fn(),
			saveMany: jest.fn(),
		};
		scraper = mockScraperService();
		// biome-ignore lint/suspicious/noExplicitAny: tests scaffolding
		useCase = new ScrapeAndSaveArticlesUseCase(scraper as any, repo as any);
	});

	it("should scrape and save articles", async () => {
		const articles: Article[] = [
			{
				id: 1,
				title: "A",
				url: "url",
				publicationDate: new Date(),
				source: "src",
			},
		];
		scraper.scrapeHackerNews.mockResolvedValue(articles);
		await useCase.execute();
		expect(scraper.scrapeHackerNews).toHaveBeenCalled();
		expect(repo.saveMany).toHaveBeenCalledWith(articles);
	});
});
