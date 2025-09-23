import { Injectable } from "@nestjs/common";
import axios from "axios";
import * as cheerio from "cheerio";
import { sub } from "date-fns";
import type Article from "../domain/article.entity.js";

function parseRelativeTime(text: string): Date {
	const now = new Date();
	const [amount, unit] = text.split(" ").filter(Boolean);
	const n = parseInt(amount, 10);
	if (unit.startsWith("minute")) return sub(now, { minutes: n });
	if (unit.startsWith("hour")) return sub(now, { hours: n });
	if (unit.startsWith("day")) return sub(now, { days: n });
	if (unit.startsWith("month")) return sub(now, { months: n });
	if (unit.startsWith("year")) return sub(now, { years: n });
	return now;
}

@Injectable()
export default class ScraperService {
	async scrapeHackerNews(): Promise<Article[]> {
		const res = await axios.get("https://news.ycombinator.com/");
		const $ = cheerio.load(res.data);
		const articles: Article[] = [];
		$(".athing").each((_, el) => {
			const title = $(el).find(".titleline a").text();
			const url = $(el).find(".titleline a").attr("href") || "";
			const subtext = $(el).next().find(".subtext");
			const ageText = subtext.find(".age").text(); // e.g., '2 hours ago'
			const publicationDate = ageText
				? parseRelativeTime(ageText.replace(" ago", ""))
				: new Date();
			articles.push({
				id: 0, // Will be set by the database
				title,
				url,
				publicationDate,
				source: "Hacker News",
			});
		});
		return articles;
	}
}
