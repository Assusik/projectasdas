import { useState } from 'react'
import { money, totals, toKopecks } from '../money'

function Budget({ items, budget, onSave }) {
  const [error, setError] = useState('')
  const { total, spent, pending } = totals(items)
  const balance = budget === null ? null : budget - total

  function submit(event) {
    event.preventDefault()
    const value = toKopecks(event.currentTarget.elements.limit.value)
    if (value === null) return setError('Введи сумму от 0 до 99 999 999,99 ₽.')
    setError('')
    onSave(value)
  }

  return (
    <aside className="panel">
      <h2>Бюджет</h2>
      <form className="budget" onSubmit={submit}>
        <input name="limit" aria-label="Бюджет в рублях" placeholder="Сумма, ₽"
          inputMode="decimal" defaultValue={budget === null ? '' : budget / 100} required />
        <button className="secondary">{budget === null ? 'Задать' : 'Сохранить'}</button>
      </form>
      {error && <p role="alert">{error}</p>}
      <dl>
        <div><dt>Весь список</dt><dd>{money(total)}</dd></div>
        <div><dt>Куплено</dt><dd>{money(spent)}</dd></div>
        <div><dt>Осталось купить</dt><dd>{money(pending)}</dd></div>
      </dl>
      {budget === null ? (
        <p>Укажи бюджет, чтобы увидеть остаток после всех покупок.</p>
      ) : (
        <div className={balance < 0 ? 'result over' : 'result'} aria-live="polite">
          <div className="row"><small>Лимит</small><small>{money(budget)}</small></div>
          <div className="bar">
            <div style={{ width: budget ? Math.min(100, total / budget * 100) + '%' : total ? '100%' : '0%' }} />
          </div>
          <p>{balance < 0 ? 'Не хватает' : 'Останется после покупок'}</p>
          <strong>{money(Math.abs(balance))}</strong>
        </div>
      )}
    </aside>
  )
}

export default Budget
