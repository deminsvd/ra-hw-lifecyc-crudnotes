import type { Note } from '../types/note';

type Props = {
  note: Note;
  onDelete: (id: number) => void | Promise<void>;
};

export function NoteCard({ note, onDelete }: Props) {
  return (
    <article className="noteCard" aria-label={`Заметка ${note.id}`}>
      <button
        className="deleteButton"
        type="button"
        aria-label="Удалить"
        title="Удалить"
        onClick={() => void onDelete(note.id)}
      >
        <svg width="16" height="16" viewBox="0 0 24 24" fill="none" xmlns="http://www.w3.org/2000/svg">
          <path d="M18 6L6 18" stroke="currentColor" strokeWidth="2" strokeLinecap="round" />
          <path d="M6 6L18 18" stroke="currentColor" strokeWidth="2" strokeLinecap="round" />
        </svg>
      </button>
      <div className="noteBody">{note.content}</div>
    </article>
  );
}
