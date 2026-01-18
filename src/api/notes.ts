import type { Note } from '../types/note';

const BASE_URL = 'http://localhost:7070';

async function request<T>(input: RequestInfo, init?: RequestInit): Promise<T> {
  const res = await fetch(input, init);
  if (!res.ok) {
    const text = await res.text().catch(() => '');
    throw new Error(text || `HTTP ${res.status}`);
  }

  if (res.status === 204) {
    return undefined as T;
  }

  return (await res.json()) as T;
}

export async function getNotes(): Promise<Note[]> {
  return request<Note[]>(`${BASE_URL}/notes`);
}

export async function addNote(content: string): Promise<void> {
  await request<void>(`${BASE_URL}/notes`, {
    method: 'POST',
    headers: { 'Content-Type': 'application/json' },
    body: JSON.stringify({ id: 0, content }),
  });
}

export async function deleteNote(id: number): Promise<void> {
  await request<void>(`${BASE_URL}/notes/${id}`, {
    method: 'DELETE',
  });
}
