import { Column, DataType, Model, Table } from "sequelize-typescript";

@Table({ tableName: "articles", timestamps: false })
export default class ArticleModel extends Model<ArticleModel> {
	@Column({
		type: DataType.INTEGER,
		autoIncrement: true,
		primaryKey: true,
	})
	declare id: number;

	@Column({ type: DataType.STRING, allowNull: false })
	declare title: string;

	@Column({ type: DataType.STRING, allowNull: false })
	declare url: string;

	@Column({ type: DataType.DATE, allowNull: true })
	declare publication_date: Date;

	@Column({ type: DataType.STRING, allowNull: false })
	declare source: string;
}
