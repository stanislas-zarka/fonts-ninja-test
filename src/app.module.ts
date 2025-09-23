import { Module } from "@nestjs/common";
import ArticlesController from "./adapters/articles.controller.js";
import { ARTICLE_REPOSITORY } from "./application/article.repository.js";
import GetAllArticlesUseCase from "./application/get-all-articles.usecase.js";
import GetRecentArticlesUseCase from "./application/get-recent-articles.usecase.js";
import ScrapeAndSaveArticlesUseCase from "./application/scrape-and-save-articles.usecase.js";
import DatabaseModule from "./infrastructure/database/database.module.js";
import ScraperService from "./infrastructure/scraper.service.js";
import SequelizeArticleRepository from "./infrastructure/sequelize-article.repository.js";

@Module({
	imports: [DatabaseModule],
	controllers: [ArticlesController],
	providers: [
		ScraperService,
		ScrapeAndSaveArticlesUseCase,
		GetAllArticlesUseCase,
		GetRecentArticlesUseCase,
		{ provide: ARTICLE_REPOSITORY, useClass: SequelizeArticleRepository },
	],
})
class AppModule {}
export default AppModule;
