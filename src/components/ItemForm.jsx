import { useState } from 'react'
import { toKopecks } from '../money'

function ItemForm({ item, onSave, onCancel }) {
  const [error, setError] = useState('')

  function submit(event) {
    event.preventDefault()
    const form = event.currentTarget
    const values = new FormData(form)
    const name = values.get('name').trim()
    const price = toKopecks(values.get('price'))
    const quantity = Number(values.get('quantity'))

    if (!name) return setError('Укажи название товара.')
    if (!price) return setError('Введи цену больше нуля, например 89,90.')
    if (!Number.isInteger(quantity) || quantity < 1 || quantity > 999) {
      return setError('Количество должно быть от 1 до 999.')
    }

    onSave({ name, price, quantity })
    setError('')
    form.reset()
    form.elements.namedItem('name').focus()
  }

  return (
    <form onSubmit={submit}>
      <div className="row">
        <h2>{item ? 'Изменить товар' : 'Добавить товар'}</h2>
        {item && <button type="button" onClick={onCancel}>Отмена</button>}
      </div>
      <div className="fields">
        <label>Название
          <input name="name" placeholder="Например, молоко" maxLength={50}
            defaultValue={item?.name} required />
        </label>
        <label>Цена за шт., ₽
          <input name="price" placeholder="0,00" inputMode="decimal"
            defaultValue={item ? item.price / 100 : ''} required />
        </label>
        <label>Кол-во
          <input name="quantity" type="number" min="1" max="999"
            defaultValue={item?.quantity ?? 1} required />
        </label>
        <button className="primary">{item ? 'Сохранить' : 'Добавить'}</button>
      </div>
      {error && <p role="alert">{error}</p>}
    </form>
  )
}

export default ItemForm
