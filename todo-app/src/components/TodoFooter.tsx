type TodoFooterProps = {
  itemsLeft: number;
  onClearCompleted: () => void;
};

export function TodoFooter({ itemsLeft, onClearCompleted }: TodoFooterProps) {
  return (
    <footer className="flex items-center justify-between px-5 py-4 text-sm text-(--color-muted)">
      <span>{itemsLeft} items left</span>

      <button onClick={onClearCompleted} className="hover:text-(--color-text)">
        Clear completed
      </button>
    </footer>
  );
}
