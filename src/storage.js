const key = 'shopping-plan-v1'

export function getPlan() {
  const saved = localStorage.getItem(key)
  return saved ? JSON.parse(saved) : { budget: null, items: [] }
}

export function savePlan(plan) {
  localStorage.setItem(key, JSON.stringify(plan))
  return plan
}
