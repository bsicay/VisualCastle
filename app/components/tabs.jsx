import { useRef } from 'react';

/**
 * Lista de pestañas accesible (flechas, Inicio y Fin para moverse).
 * El panel lo dibuja quien la usa, con id `${idPrefix}-panel-${id}`
 * y aria-labelledby `${idPrefix}-tab-${id}`.
 */
export function Tabs({
  label,
  idPrefix,
  items,
  value,
  onChange,
  renderTab,
  listClassName,
  tabClassName,
}) {
  const listRef = useRef(null);

  const handleKeyDown = event => {
    const index = items.findIndex(item => item.id === value);
    const keys = {
      ArrowRight: index + 1,
      ArrowDown: index + 1,
      ArrowLeft: index - 1,
      ArrowUp: index - 1,
      Home: 0,
      End: items.length - 1,
    };
    if (!(event.key in keys)) return;
    event.preventDefault();
    const next = items[(keys[event.key] + items.length) % items.length];
    onChange(next.id);
    listRef.current?.querySelector(`#${idPrefix}-tab-${next.id}`)?.focus();
  };

  return (
    <div ref={listRef} role="tablist" aria-label={label} className={listClassName}>
      {items.map(item => {
        const selected = item.id === value;
        return (
          <button
            key={item.id}
            type="button"
            role="tab"
            id={`${idPrefix}-tab-${item.id}`}
            aria-selected={selected}
            aria-controls={`${idPrefix}-panel-${item.id}`}
            tabIndex={selected ? 0 : -1}
            className={tabClassName}
            onClick={() => onChange(item.id)}
            onKeyDown={handleKeyDown}
          >
            {renderTab(item, selected)}
          </button>
        );
      })}
    </div>
  );
}
