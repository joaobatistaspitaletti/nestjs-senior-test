import { getFromCache } from '../common/cache';

export class OrdersRepository {
  async findAll(filters: any) {
    const key = JSON.stringify(filters);

    return getFromCache(key, async () => {
      const data = await this.fakeDb();
      return data.filter(o => o.status === filters.status);
    });
  }

  private async fakeDb() {
    await new Promise(r => setTimeout(r, 200));
    return Array.from({ length: 200_000 }).map((_, i) => ({
      id: i,
      status: i % 2 === 0 ? 'PAID' : 'PENDING',
      customerId: i % 1000,
    }));
  }
}