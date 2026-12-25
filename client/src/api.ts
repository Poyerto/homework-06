export const kinds = ['Коммутатор', 'Маршрутизатор', 'Точка доступа'] as const;
export type Device = { id: number; title: string; kind: typeof kinds[number] };
export type Draft = Omit<Device, 'id'>;

export class DuplicateDeviceError extends Error {}

async function request<T>(options?: RequestInit): Promise<T> {
  const response = await fetch('/api/items', options);
  if (response.status === 409) throw new DuplicateDeviceError();
  if (!response.ok) throw new Error('HTTP ' + response.status);
  return response.json();
}

export const loadDevices = () => request<Device[]>();
export const addDevice = (draft: Draft) => request<Device>({
  method: 'POST',
  headers: { 'Content-Type': 'application/json' },
  body: JSON.stringify(draft),
});
