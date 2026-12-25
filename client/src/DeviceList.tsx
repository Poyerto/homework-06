import { Router, Server, Wifi, Search } from 'lucide-react';
import type { Device } from './api';

const icons = { 'Коммутатор': Server, 'Маршрутизатор': Router, 'Точка доступа': Wifi };
type Props = { devices: Device[]; query: string; onQuery: (value: string) => void };

export function DeviceList({ devices, query, onQuery }: Props) {
  const term = query.trim().toLowerCase();
  const matches = devices.filter(d => (d.title + ' ' + d.kind).toLowerCase().includes(term));
  return <section>
    <div className="bar">
      <h2>Оборудование <span>{devices.length}</span></h2>
      <label className="search"><Search size={17}/>
        <input type="search" aria-label="Поиск" placeholder="Поиск по названию или типу"
          value={query} onChange={event => onQuery(event.target.value)} />
      </label>
    </div>
    {!devices.length ? <p>Пока нет устройств. Добавьте первое через форму.</p>
      : !matches.length ? <p>Нет совпадений. Попробуйте другой запрос.</p>
      : <ul>{matches.map(device => {
        const Icon = icons[device.kind];
        return <li key={device.id}>
          <div className="icon"><Icon size={21}/></div>
          <strong>{device.title}</strong><small>{device.kind}</small>
          <code>#{String(device.id).padStart(3, '0')}</code>
        </li>;
      })}</ul>}
  </section>;
}
