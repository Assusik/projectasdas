import { money } from '../money'

function ShoppingItem({ item, onToggle, onEdit, onDelete }) {
  const { id, name, price, quantity, bought } = item

  return (
    <li className={bought ? 'bought' : ''}>
      <label className="product">
        <input type="checkbox" checked={bought} onChange={() => onToggle(id)} />
        <span>
          <strong>{name}</strong>
          <small>{quantity} шт. × {money(price)}</small>
        </span>
      </label>
      <b>{money(price * quantity)}</b>
      <button onClick={() => onEdit(id)}>Изменить</button>
      <button className="delete" aria-label={'Удалить ' + name} onClick={() => onDelete(id)}>×</button>
    </li>
  )
}

export default ShoppingItem
