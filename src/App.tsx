import { useCallback, useEffect, useMemo, useState } from 'react';
import type { Note } from './types/note';
import { addNote, deleteNote, getNotes } from './api/notes';
import { NoteCard } from './components/NoteCard';
import { RefreshButton } from './components/RefreshButton';
import { NewNoteForm } from './components/NewNoteForm';

export default function App() {
  const [notes, setNotes] = useState<Note[]>([]);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState<string | null>(null);

  const load = useCallback(async () => {
    setLoading(true);
    setError(null);
    try {
      const data = await getNotes();
      setNotes(data);
    } catch (e) {
      setError(e instanceof Error ? e.message : 'Не удалось загрузить заметки');
    } finally {
      setLoading(false);
    }
  }, []);

  useEffect(() => {
    void load();
  }, [load]);

  const onAdd = useCallback(
    async (content: string) => {
      setError(null);
      try {
        await addNote(content);
        await load();
      } catch (e) {
        setError(e instanceof Error ? e.message : 'Не удалось добавить заметку');
        throw e;
      }
    },
    [load]
  );

  const onDelete = useCallback(
    async (id: number) => {
      setError(null);
      try {
        await deleteNote(id);
        await load();
      } catch (e) {
        setError(e instanceof Error ? e.message : 'Не удалось удалить заметку');
      }
    },
    [load]
  );

  const isEmpty = useMemo(() => !loading && notes.length === 0, [loading, notes.length]);

  return (
    <div className="page">
      <header className="header">
        <h1 className="title">Notes</h1>
        <RefreshButton onClick={load} disabled={loading} />
      </header>

      {error && <div className="alert">{error}</div>}

      <main className="content">
        <section className="notesGrid" aria-label="Заметки">
          {notes.map((note) => (
            <NoteCard key={note.id} note={note} onDelete={onDelete} />
          ))}

          {isEmpty && <div className="hint">Пока нет заметок. Добавьте первую ниже 👇</div>}
        </section>

        <section className="newNote" aria-label="Новая заметка">
          <h2 className="sectionTitle">New Note</h2>
          <NewNoteForm onAdd={onAdd} disabled={loading} />
        </section>
      </main>

      <footer className="footer">
        <span className="muted">
          Backend: <code>http://localhost:7070/notes</code>
        </span>
      </footer>
    </div>
  );
}
