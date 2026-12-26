export const STORAGE_KEY = 'observatoryDemoData'
export const SESSION_KEY = 'observatoryDemoSession'

export function readData() {
  try {
    const data = JSON.parse(localStorage.getItem(STORAGE_KEY))
    if (data && Array.isArray(data.users) && Array.isArray(data.ratings)) {
      if (!Array.isArray(data.messages)) data.messages = []
      return data
    }
  } catch { /* fall back to an empty store */ }
  return { users: [], ratings: [], messages: [] }
}

export function saveData(data) {
  localStorage.setItem(STORAGE_KEY, JSON.stringify(data))
}

export function readMember() {
  try {
    const session = JSON.parse(sessionStorage.getItem(SESSION_KEY))
    if (!session || session.role !== 'member') return null
    return readData().users.find((user) => user.id === session.userId) || null
  } catch { return null }
}

export function displayDate(value) {
  if (!value) return 'Recently'
  return new Date(value.includes('T') ? value : `${value}T12:00:00`).toLocaleDateString('en-GB', {
    day: 'numeric', month: 'short', year: 'numeric',
  })
}
