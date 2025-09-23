import { jest } from "@jest/globals";
import type { INestApplication } from "@nestjs/common";
import { Module } from "@nestjs/common";
import { Test } from "@nestjs/testing";
import request from "supertest";
import ArticlesController from "./articles.controller";
import type Article from "../domain/article.entity";

// Mock implementations for use cases
const mockGetAllArticlesUseCase = {
	execute: jest
		.fn<
			() => Promise<{
				data: Article[];
				total: number;
				page: number;
				limit: number;
			}>
		>()
		.mockResolvedValue({ data: [], total: 0, page: 1, limit: 10 }),
};
const mockScrapeAndSaveArticlesUseCase = {
	execute: jest.fn<() => Promise<any>>(),
};
const mockGetRecentArticlesUseCase = {
	execute: jest
		.fn<
			() => Promise<{
				data: Article[];
				total: number;
				page: number;
				limit: number;
			}>
		>()
		.mockResolvedValue({ data: [], total: 0, page: 1, limit: 10 }),
};

@Module({
	controllers: [ArticlesController],
	providers: [
		{ provide: 'ScrapeAndSaveArticlesUseCase', useValue: mockScrapeAndSaveArticlesUseCase },
		{ provide: 'GetAllArticlesUseCase', useValue: mockGetAllArticlesUseCase },
		{ provide: 'GetRecentArticlesUseCase', useValue: mockGetRecentArticlesUseCase },
	],
})
class TestArticlesModule {}

describe("ArticlesController (integration)", () => {
	let app: INestApplication;

	beforeAll(async () => {
		const moduleRef = await Test.createTestingModule({
			imports: [TestArticlesModule],
		}).compile();
		app = moduleRef.createNestApplication();
		await app.init();
		app.useLogger(false); // Disable all NestJS logs for tests
	});

	afterAll(async () => {
		if (app) {
			await app.close();
		}
	});

	it("GET /articles should return paginated articles", async () => {
		const res = await request(app.getHttpServer()).get("/articles");
		expect(res.status).toBe(200);
		expect(res.body).toHaveProperty("data");
		expect(Array.isArray(res.body.data)).toBe(true);
	});

	it("POST /scrape should trigger scraping", async () => {
		const res = await request(app.getHttpServer()).post("/scrape");
		expect(res.status).toBe(201);
		expect(res.body).toHaveProperty("message");
		expect(res.body.message).toBe("Scraping done and articles saved.");
	});

	it("GET /articles with invalid page param returns 400", async () => {
		const res = await request(app.getHttpServer()).get("/articles?page=notanumber");
		expect(res.status).toBe(400);
	});

	it("GET /articles/recent with invalid days param returns 400", async () => {
		const res = await request(app.getHttpServer()).get("/articles/recent?days=bad");
		expect(res.status).toBe(400);
	});

	it("POST /scrape handles service error", async () => {
		const originalConsoleError = console.error;
		console.error = jest.fn(); // Suppress error log
		mockScrapeAndSaveArticlesUseCase.execute.mockRejectedValueOnce(new Error("fail"));
		const res = await request(app.getHttpServer()).post("/scrape");
		expect(res.status).toBe(500);
		console.error = originalConsoleError; // Restore after test
	});
});
