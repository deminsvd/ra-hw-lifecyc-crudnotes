type Props = {
  onClick: () => void | Promise<void>;
  disabled?: boolean;
};

export function RefreshButton({ onClick, disabled }: Props) {
  return (
    <button
      type="button"
      className="refresh-button"
      aria-label="Обновить"
      title="Обновить"
      onClick={() => void onClick()}
      disabled={disabled}
    >
      <img
      src="https://cdn-icons-png.flaticon.com/512/17105/17105803.png"
      alt="Обновить"
      />
    </button>
  );
}
