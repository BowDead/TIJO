import styles from "./SidebarNav.module.scss";

export function SidebarNav({ items, value, onChange, disabled, label }) {
  function handleKeyDown(event) {
    const index = items.findIndex((item) => item.id === value);
    const step = { ArrowDown: 1, ArrowUp: -1 }[event.key];
    if (!step || disabled || index === -1) return;

    event.preventDefault();
    const next = items[(index + step + items.length) % items.length];
    onChange(next.id);
    event.currentTarget.querySelector(`[data-tab="${next.id}"]`)?.focus();
  }

  return (
    <nav className={styles.nav} aria-label={label}>
      <div
        className={styles.list}
        role="tablist"
        aria-orientation="vertical"
        onKeyDown={handleKeyDown}
      >
        {items.map((item) => {
          const selected = item.id === value;
          return (
            <button
              key={item.id}
              type="button"
              role="tab"
              data-tab={item.id}
              aria-selected={selected}
              disabled={disabled}
              tabIndex={selected && !disabled ? 0 : -1}
              className={styles.item}
              onClick={() => onChange(item.id)}
            >
              {item.label}
            </button>
          );
        })}
      </div>
    </nav>
  );
}
