import { Injectable } from "@nestjs/common";
import type { CreationAttributes } from "sequelize";
import { Op } from "sequelize";

import type ArticleRepository from "../application/article.repository.js";
import type Article from "../domain/article.entity.js";
import ArticleModel from "./database/models/article.model.js";

@Injectable()
class SequelizeArticleRepository implements ArticleRepository {
	async saveMany(articles: Article[]): Promise<void> {
		await ArticleModel.bulkCreate(
			articles.map((a) => ({
				title: a.title,
				url: a.url,
				publication_date: a.publicationDate ?? null,
				source: a.source,
			})) as Array<CreationAttributes<ArticleModel>>,
			{ ignoreDuplicates: true },
		);
	}

	async findAll(): Promise<Article[]> {
		const models = await ArticleModel.findAll();
		return models.map((m: ArticleModel) => ({
			id: m.id,
			title: m.title,
			url: m.url,
			publicationDate: m.publication_date,
			source: m.source,
		}));
	}

	async findRecent(days: number): Promise<Article[]> {
		const since = new Date();
		since.setDate(since.getDate() - days);
		const models = await ArticleModel.findAll({
			where: { publication_date: { [Op.gte]: since } },
			order: [["publication_date", "DESC"]],
		});
		return models.map((m: ArticleModel) => ({
			id: m.id,
			title: m.title,
			url: m.url,
			publicationDate: m.publication_date,
			source: m.source,
		}));
	}

	async findAllPaginated(page: number, limit: number) {
		const offset = (page - 1) * limit;
		const { rows, count } = await ArticleModel.findAndCountAll({
			offset,
			limit,
			order: [["publication_date", "DESC"]],
		});
		return {
			data: rows.map((m: ArticleModel) => ({
				id: m.id,
				title: m.title,
				url: m.url,
				publicationDate: m.publication_date,
				source: m.source,
			})),
			total: count,
			page,
			limit,
		};
	}

	async findRecentPaginated(days: number, page: number, limit: number) {
		const offset = (page - 1) * limit;
		const since = new Date();
		since.setDate(since.getDate() - days);
		const { rows, count } = await ArticleModel.findAndCountAll({
			where: { publication_date: { [Op.gte]: since } },
			offset,
			limit,
			order: [["publication_date", "DESC"]],
		});
		return {
			data: rows.map((m: ArticleModel) => ({
				id: m.id,
				title: m.title,
				url: m.url,
				publicationDate: m.publication_date,
				source: m.source,
			})),
			total: count,
			page,
			limit,
		};
	}
}
export default SequelizeArticleRepository;
