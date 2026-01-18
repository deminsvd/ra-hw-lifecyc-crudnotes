import type { Note } from './types';

const BASE_URL = 'http://localhost:7070';

async function request<T>(path: string, init?: RequestInit): Promise<T> {
  const res = await fetch(`${BASE_URL}${path}`, {
    ...init,
    headers: {
      ...(init?.headers ?? {}),
      ...(init?.body ? { 'Content-Type': 'application/json' } : {}),
    },
  });

  if (!res.ok) {
    const text = await res.text().catch(() => '');
    throw new Error(`${res.status} ${res.statusText}${text ? `: ${text}` : ''}`);
  }

  // NOTE: backend returns 204 for POST/DELETE
  if (res.status === 204) {
    return undefined as T;
  }

  return (await res.json()) as T;
}

export async function getNotes(): Promise<Note[]> {
  return request<Note[]>('/notes');
}

export async function addNote(content: string): Promise<void> {
  await request<void>('/notes', {
    method: 'POST',
    body: JSON.stringify({ id: 0, content }),
  });
}

export async function deleteNote(id: number): Promise<void> {
  await request<void>(`/notes/${id}`, { method: 'DELETE' });
}
