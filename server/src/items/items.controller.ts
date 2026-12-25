import { Body, Controller, Get, Post } from '@nestjs/common';
import { ItemsService } from './items.service';

@Controller('items')
export class ItemsController {
  constructor(private readonly items: ItemsService) {}

  @Get()
  list() {
    return this.items.list();
  }

  @Post()
  create(@Body() body: { title?: unknown; kind?: unknown } | null) {
    return this.items.create(body?.title, body?.kind);
  }
}
