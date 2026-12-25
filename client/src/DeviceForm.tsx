import { useState, type FormEvent } from 'react';
import { Plus } from 'lucide-react';
import { DuplicateDeviceError, kinds, type Draft } from './api';

type Props = { save: (draft: Draft) => Promise<void> };

export function DeviceForm({ save }: Props) {
  const [title, setTitle] = useState('');
  const [kind, setKind] = useState<Draft['kind']>(kinds[0]);
  const [busy, setBusy] = useState(false);
  const [error, setError] = useState('');

  async function submit(event: FormEvent) {
    event.preventDefault();
    if (busy) return;
    if (!title.trim()) {
      setError('Введите название устройства');
      return;
    }
    setBusy(true);
    setError('');
    try {
      await save({ title: title.trim(), kind });
      setTitle('');
    } catch (error) {
      setError(error instanceof DuplicateDeviceError
        ? 'Устройство с таким названием уже есть в журнале.'
        : 'Не удалось добавить устройство. Проверьте сервер и повторите отправку.');
    } finally {
      setBusy(false);
    }
  }

  return <form onSubmit={submit}>
    <h2>Новое устройство</h2>
    <fieldset disabled={busy}>
      <label>Название
        <input placeholder="Например, CSW-01" value={title} maxLength={64}
          onChange={event => { setTitle(event.target.value); setError(''); }} />
      </label>
      <label>Тип устройства
        <select value={kind} onChange={event => setKind(event.target.value as Draft['kind'])}>
          {kinds.map(name => <option key={name}>{name}</option>)}
        </select>
      </label>
      <button><Plus size={18}/>{busy ? 'Сохранение…' : 'Добавить'}</button>
    </fieldset>
    {error && <p role="alert">{error}</p>}
  </form>;
}
