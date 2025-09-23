import SequelizeArticleRepository from './sequelize-article.repository';
import ArticleModel from './database/models/article.model';

describe('SequelizeArticleRepository', () => {
  const repo = new SequelizeArticleRepository();

  afterEach(() => {
    jest.restoreAllMocks();
  });

  it('findAllPaginated returns paginated data', async () => {
    jest.spyOn(ArticleModel, 'findAndCountAll').mockResolvedValue({
      rows: [{ id: 1 }],
      count: 1,
    } as any);
    const result = await repo.findAllPaginated(1, 10);
    expect(result.data).toHaveLength(1);
    expect(result.total).toBe(1);
    expect(result.page).toBe(1);
    expect(result.limit).toBe(10);
  });

  it('findRecentPaginated returns recent data', async () => {
    jest.spyOn(ArticleModel, 'findAndCountAll').mockResolvedValue({
      rows: [{ id: 2 }],
      count: 1,
    } as any);
    const result = await repo.findRecentPaginated(7, 1, 10);
    expect(result.data[0].id).toBe(2);
  });

  it('saveMany calls bulkCreate', async () => {
    const bulkCreateMock = jest.spyOn(ArticleModel, 'bulkCreate').mockResolvedValue([{}] as any);
    await repo.saveMany([{ id: 3, title: '', url: '', publicationDate: null, source: '' }]);
    expect(bulkCreateMock).toHaveBeenCalled();
  });

  it('throws if findAndCountAll fails', async () => {
    jest.spyOn(ArticleModel, 'findAndCountAll').mockRejectedValue(new Error('fail'));
    await expect(repo.findAllPaginated(1, 10)).rejects.toThrow('fail');
  });

  it('findAll returns all articles', async () => {
    jest.spyOn(ArticleModel, 'findAll').mockResolvedValue([
      { id: 1, title: 'A', url: 'u', publication_date: new Date('2020-01-01'), source: 's' },
      { id: 2, title: 'B', url: 'v', publication_date: new Date('2020-01-02'), source: 't' },
    ] as any);
    const result = await repo.findAll();
    expect(result).toHaveLength(2);
    expect(result[0].id).toBe(1);
    expect(result[1].title).toBe('B');
  });

  it('findAll returns empty array if no articles', async () => {
    jest.spyOn(ArticleModel, 'findAll').mockResolvedValue([] as any);
    const result = await repo.findAll();
    expect(result).toEqual([]);
  });

  it('findAll throws if model throws', async () => {
    jest.spyOn(ArticleModel, 'findAll').mockRejectedValue(new Error('fail'));
    await expect(repo.findAll()).rejects.toThrow('fail');
  });

  it('findRecent returns recent articles', async () => {
    jest.spyOn(ArticleModel, 'findAll').mockResolvedValue([
      { id: 3, title: 'C', url: 'w', publication_date: new Date('2020-01-03'), source: 'u' },
    ] as any);
    const result = await repo.findRecent(7);
    expect(result).toHaveLength(1);
    expect(result[0].id).toBe(3);
  });

  it('findRecent returns empty array if no recent articles', async () => {
    jest.spyOn(ArticleModel, 'findAll').mockResolvedValue([] as any);
    const result = await repo.findRecent(7);
    expect(result).toEqual([]);
  });

  it('findRecent throws if model throws', async () => {
    jest.spyOn(ArticleModel, 'findAll').mockRejectedValue(new Error('fail'));
    await expect(repo.findRecent(7)).rejects.toThrow('fail');
  });
});
