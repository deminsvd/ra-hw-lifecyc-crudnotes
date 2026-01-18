import { useMemo, useState } from 'react';
import type { FormEvent } from 'react';

type Props = {
  onAdd: (content: string) => Promise<void> | void;
  disabled?: boolean;
};

export function NewNoteForm({ onAdd, disabled }: Props) {
  const [value, setValue] = useState('');
  const [submitting, setSubmitting] = useState(false);

  const canSubmit = useMemo(() => {
    return !disabled && !submitting && value.trim().length > 0;
  }, [disabled, submitting, value]);

  async function handleSubmit(e: FormEvent) {
    e.preventDefault();
    if (!canSubmit) return;

    const content = value.trim();
    setSubmitting(true);
    try {
      await onAdd(content);
      setValue('');
    } finally {
      setSubmitting(false);
    }
  }

  return (
    <form className="newNoteForm" onSubmit={handleSubmit}>
      <textarea
        className="newNoteInput"
        value={value}
        onChange={(e) => setValue(e.target.value)}
        placeholder="Введите текст заметки..."
        rows={5}
        disabled={disabled || submitting}
      />

      <button className="sendButton" type="submit" aria-label="Добавить" title="Добавить" disabled={!canSubmit}>
        <svg width="20" height="20" viewBox="0 0 24 24" fill="none" xmlns="http://www.w3.org/2000/svg">
          <path
            d="M4 12L20 4L13 20L11 13L4 12Z"
            stroke="currentColor"
            strokeWidth="2"
            strokeLinejoin="round"
          />
        </svg>
      </button>
    </form>
  );
}
