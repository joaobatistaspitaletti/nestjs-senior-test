import { Injectable, Logger, OnModuleInit, OnModuleDestroy } from '@nestjs/common';
import { OrdersRepository } from './orders.repository';
import { globalEmitter } from '../common/global-emitter';

@Injectable()
export class OrdersService implements OnModuleInit, OnModuleDestroy {
  private readonly logger = new Logger(OrdersService.name);

  constructor(private readonly repository: OrdersRepository) {}

  onModuleInit() {
    globalEmitter.on('order.created', (order) => {
      this.process(order);
    });
  }

  onModuleDestroy() {}

  async findAll(filters: any) {
    this.logger.debug(`Filters: ${JSON.stringify(filters)}`);
    return this.repository.findAll(filters);
  }

  async create(order: any) {
    globalEmitter.emit('order.created', order);
    return { status: 'created' };
  }

  private process(order: any) {
    return order?.id;
  }
}