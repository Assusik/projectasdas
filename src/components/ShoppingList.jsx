import ShoppingItem from './ShoppingItem'

function ShoppingList({ items, filter, onFilter, onToggle, onEdit, onDelete, onClear }) {
  let visible = items
  if (filter === 'Купить') visible = items.filter(item => !item.bought)
  if (filter === 'Куплено') visible = items.filter(item => item.bought)

  return (
    <>
      <div className="row filters">
        <div>
          {['Все', 'Купить', 'Куплено'].map(label => (
            <button key={label} aria-pressed={filter === label}
              onClick={() => onFilter(label)}>{label}</button>
          ))}
        </div>
        {items.length > 0 && <button onClick={onClear}>Очистить список</button>}
      </div>

      {visible.length === 0 && (
        <p className="empty">
          {!items.length ? 'Добавь первый товар в список' :
            filter === 'Купить' ? 'Всё куплено' : 'Пока ничего не куплено'}
        </p>
      )}

      <ul>
        {visible.map(item => (
          <ShoppingItem key={item.id} item={item}
            onToggle={onToggle} onEdit={onEdit} onDelete={onDelete} />
        ))}
      </ul>
    </>
  )
}

export default ShoppingList
