import type { StudentItemType } from '../types/constant-types'

const getItem = (key: string): StudentItemType[] | null => {
  if (!key) {
    alert('provide key')
    return null
  }
  const item = localStorage.getItem(key)

  if (!item) {
    alert('item not found!!')
    return null
  }

  return JSON.parse(item)
}

const setItem = ({ key, item }: { key: string; item: StudentItemType[] }): void => {
  if (!key || !item) {
    alert('key or item not provided')
    return
  }
  const data = JSON.stringify(item)
  localStorage.setItem(key, data)
  return
}

export { getItem, setItem }
