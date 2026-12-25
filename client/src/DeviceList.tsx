import { useState } from 'react';
import { Router, Server, Wifi, Search } from 'lucide-react';
import type { Device } from './api';

type SortOrder = 'default' | 'asc' | 'desc';

const icons = { 'Коммутатор': Server, 'Маршрутизатор': Router, 'Точка доступа': Wifi };
type Props = { devices: Device[]; query: string; onQuery: (value: string) => void };

export function DeviceList({ devices, query, onQuery }: Props) {
  const [sortOrder, setSortOrder] = useState<SortOrder>('default');
  const term = query.trim().toLowerCase();
  const matches = devices.filter(d => (d.title + ' ' + d.kind).toLowerCase().includes(term));
  const sorted = sortOrder === 'default'
    ? matches
    : [...matches].sort((a, b) => {
        const cmp = a.title.localeCompare(b.title, 'ru', { numeric: true, sensitivity: 'base' });
        return sortOrder === 'asc' ? cmp : -cmp;
      });

  return <section>
    <div className="bar">
      <h2>Оборудование <span>{devices.length}</span></h2>
      <div className="controls">
        <label className="search"><Search size={17}/>
          <input type="search" aria-label="Поиск" placeholder="Поиск по названию или типу"
            value={query} onChange={event => onQuery(event.target.value)} />
        </label>
        <select className="sort" aria-label="Сортировка по названию"
          value={sortOrder} onChange={event => setSortOrder(event.target.value as SortOrder)}>
          <option value="default">По умолчанию</option>
          <option value="asc">По названию А–Я</option>
          <option value="desc">По названию Я–А</option>
        </select>
      </div>
    </div>
    {!devices.length ? <p>Пока нет устройств. Добавьте первое через форму.</p>
      : !sorted.length ? <p>Нет совпадений. Попробуйте другой запрос.</p>
      : <ul>{sorted.map(device => {
        const Icon = icons[device.kind];
        return <li key={device.id}>
          <div className="icon"><Icon size={21}/></div>
          <strong>{device.title}</strong><small>{device.kind}</small>
          <code>#{String(device.id).padStart(3, '0')}</code>
        </li>;
      })}</ul>}
  </section>;
}
