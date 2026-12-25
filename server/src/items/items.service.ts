import { BadRequestException, ConflictException, Injectable } from '@nestjs/common';

const kinds = ['Коммутатор', 'Маршрутизатор', 'Точка доступа'];

@Injectable()
export class ItemsService {
  private readonly items: { id: number; title: string; kind: string }[] = [];

  list() {
    return this.items;
  }

  create(value: unknown, kind: unknown = 'Коммутатор') {
    const title = typeof value === 'string' ? value.trim() : '';
    if (!title || title.length > 64) {
      throw new BadRequestException('Введите название от 1 до 64 символов');
    }
    if (typeof kind !== 'string' || !kinds.includes(kind)) {
      throw new BadRequestException('Неизвестный тип устройства');
    }
    const key = title.toLowerCase();
    if (this.items.some(device => device.title.toLowerCase() === key)) {
      throw new ConflictException('Устройство с таким названием уже есть в журнале');
    }
    const item = { id: this.items.length + 1, title, kind };
    this.items.unshift(item);
    return item;
  }
}
