import { useState } from 'react'
import { useQuery, useMutation, useQueryClient } from '@tanstack/react-query'
import { getPlan, savePlan } from './storage'
import ItemForm from './components/ItemForm'
import ShoppingList from './components/ShoppingList'
import Budget from './components/Budget'
import './App.css'

function App() {
  const [editing, setEditing] = useState(null)
  const [filter, setFilter] = useState('Все')
  const client = useQueryClient()

  const { data, isPending, isError } = useQuery({
    queryKey: ['plan'],
    queryFn: getPlan,
    retry: false
  })

  const mutation = useMutation({
    mutationFn: savePlan,
    onSuccess: plan => client.setQueryData(['plan'], plan)
  })

  if (isPending) return <p>Загрузка…</p>
  if (isError) return <p role="alert">Не удалось прочитать список покупок.</p>

  const { budget, items } = data
  const current = items.find(item => item.id === editing)

  function update(changes) {
    mutation.mutate({ ...data, ...changes })
  }

  function saveItem(values) {
    if (current) {
      update({ items: items.map(item => item.id === editing ? { ...item, ...values } : item) })
    } else {
      const item = { ...values, id: Date.now(), bought: false }
      update({ items: [...items, item] })
      setFilter('Все')
    }
    setEditing(null)
  }

  function toggleItem(id) {
    update({
      items: items.map(item => item.id === id ? { ...item, bought: !item.bought } : item)
    })
  }

  function deleteItem(id) {
    update({ items: items.filter(item => item.id !== id) })
    if (editing === id) setEditing(null)
  }

  function clearList() {
    if (!window.confirm('Удалить все покупки? Бюджет сохранится.')) return
    update({ items: [] })
    setEditing(null)
    setFilter('Все')
  }

  return (
    <>
      <header>
        <div className="wrap brand">
          <svg width="32" height="32" viewBox="0 0 32 32" aria-hidden="true">
            <path d="M3 13h26l-3 14H6z" fill="currentColor" />
            <path d="M8 13l6-9m10 9-6-9" stroke="currentColor" strokeWidth="3" strokeLinecap="round" />
            <path d="M12 17v6m8-6v6" stroke="#17181b" strokeWidth="2.5" />
          </svg>
          BASKET
        </div>
      </header>
      <main className="wrap">
        <h1>План покупок</h1>
        {mutation.isError && <p role="alert">Не удалось сохранить изменения в браузере.</p>}
        <div className="layout">
          <section className="panel">
            <ItemForm key={current?.id ?? 'new'} item={current}
              onSave={saveItem} onCancel={() => setEditing(null)} />
            <ShoppingList items={items} filter={filter} onFilter={setFilter}
              onToggle={toggleItem} onEdit={setEditing} onDelete={deleteItem}
              onClear={clearList} />
          </section>
          <Budget items={items} budget={budget} onSave={value => update({ budget: value })} />
        </div>
      </main>
    </>
  )
}

export default App
