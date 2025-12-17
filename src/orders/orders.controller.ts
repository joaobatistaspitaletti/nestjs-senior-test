import { Controller, Get, Post, Query, Body } from '@nestjs/common';
import { OrdersService } from './orders.service';
import { FilterOrdersDto } from './dto/filter-orders.dto';

@Controller('orders')
export class OrdersController {
  constructor(private readonly service: OrdersService) {}

  @Get()
  async findAll(@Query() query: FilterOrdersDto) {
    return this.service.findAll(query);
  }

  @Post()
  async create(@Body() body: any) {
    return this.service.create(body);
  }
}