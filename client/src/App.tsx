import { useEffect, useState } from 'react';
import { Network, Info } from 'lucide-react';
import { DeviceForm } from './DeviceForm';
import { DeviceList } from './DeviceList';
import { addDevice, loadDevices, type Device, type Draft } from './api';

export function App() {
  const [devices, setDevices] = useState<Device[]>([]);
  const [status, setStatus] = useState<'loading' | 'ready' | 'error'>('loading');
  const [query, setQuery] = useState('');

  async function reload() {
    setStatus('loading');
    try {
      setDevices(await loadDevices());
      setStatus('ready');
    } catch {
      setStatus('error');
    }
  }

  useEffect(() => { void reload(); }, []);

  async function save(draft: Draft) {
    const created = await addDevice(draft);
    // После перезапуска сервер может заново выдать уже знакомый ID.
    if (devices.some(device => device.id === created.id)) {
      await reload();
    } else {
      setDevices(previous => [created, ...previous]);
    }
    setQuery('');
  }

  return <main>
    <header><Network size={24}/> NETLAB <b>Стенд 01</b></header>
    <h1>Сетевой журнал</h1>
    {status === 'loading' && <p role="status">Загружаем устройства…</p>}
    {status === 'error' && <section>
      <p role="alert">Не удалось загрузить список устройств.</p>
      <button onClick={reload}>Повторить загрузку</button>
    </section>}
    {status === 'ready' && <>
      <DeviceForm save={save}/>
      <DeviceList devices={devices} query={query} onQuery={setQuery}/>
    </>}
    <footer><Info size={16}/>После перезапуска сервера журнал очищается.</footer>
  </main>;
}
