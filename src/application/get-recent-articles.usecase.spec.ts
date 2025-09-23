import GetRecentArticlesUseCase from './get-recent-articles.usecase';
import type { ArticleRepository } from './article.repository';

describe('GetRecentArticlesUseCase', () => {
  const mockRepo: jest.Mocked<ArticleRepository> = {
    findRecentPaginated: jest.fn(),
    findAllPaginated: jest.fn(),
    saveMany: jest.fn(),
    findAll: jest.fn(),
    findRecent: jest.fn(),
  };
  const useCase = new GetRecentArticlesUseCase(mockRepo);

  it('returns recent articles with correct pagination', async () => {
    mockRepo.findRecentPaginated.mockResolvedValue({
      data: [{ id: 1 } as any],
      total: 1,
      page: 1,
      limit: 10,
    });
    const result = await useCase.execute({ days: 7, page: 1, limit: 10 });
    expect(result.data).toHaveLength(1);
    expect(result.page).toBe(1);
    expect(result.limit).toBe(10);
    expect(mockRepo.findRecentPaginated).toHaveBeenCalledWith(7, 1, 10);
  });

  it('returns empty data if repo returns empty', async () => {
    mockRepo.findRecentPaginated.mockResolvedValue({
      data: [],
      total: 0,
      page: 1,
      limit: 10,
    });
    const result = await useCase.execute({ days: 7, page: 1, limit: 10 });
    expect(result.data).toEqual([]);
    expect(result.total).toBe(0);
  });

  it('throws if repo throws', async () => {
    mockRepo.findRecentPaginated.mockRejectedValue(new Error('fail'));
    await expect(
      useCase.execute({ days: 7, page: 1, limit: 10 })
    ).rejects.toThrow('fail');
  });
});
