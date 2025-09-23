import { Module } from "@nestjs/common";
import { SequelizeModule } from "@nestjs/sequelize";
import ArticleModel from "./models/article.model.js";

@Module({
	imports: [
		SequelizeModule.forRoot({
			dialect: "mysql",
			host: process.env.DB_HOST || "localhost",
			port: +(process.env.DB_PORT || 3306),
			username: process.env.DB_USER || "root",
			password: process.env.DB_PASSWORD || "yourpassword",
			database: process.env.DB_NAME || "news",
			autoLoadModels: true,
			synchronize: true,
			models: [ArticleModel],
		}),
		SequelizeModule.forFeature([ArticleModel]),
	],
	exports: [SequelizeModule],
})
class DatabaseModule {}
export default DatabaseModule;
