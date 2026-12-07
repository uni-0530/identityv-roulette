import type { Character } from './characters'

type CharacterRow = {
  id: number
  name: string
  image: string
  side: string
  is_excluded: number
}

type SettingsRow = {
  id: number
  exclude_after_spin: number
}

const toCharacter = (row: CharacterRow): Character => ({
  id: row.id,
  name: row.name,
  image: row.image,
  isExcluded: row.is_excluded === 1,
})

export const fetchState = async () => {
  const res = await fetch('/api/state')
  if (!res.ok) throw new Error('読み込みに失敗しました')
  const data: { characters: CharacterRow[]; settings: SettingsRow } = await res.json()
  return {
    characters: data.characters.map(toCharacter),
    excludeAfterSpin: data.settings.exclude_after_spin === 1,
  }
}

export const updateCharacter = async (id: number, isExcluded: boolean) => {
  await fetch(`/api/characters/${id}`, {
    method: 'PUT',
    headers: { 'Content-Type': 'application/json' },
    body: JSON.stringify({ isExcluded }),
  })
}

export const resetAllCharacters = async () => {
  await fetch('/api/characters/reset', { method: 'POST' })
}

export const updateSettings = async (excludeAfterSpin: boolean) => {
  await fetch('/api/settings', {
    method: 'PUT',
    headers: { 'Content-Type': 'application/json' },
    body: JSON.stringify({ excludeAfterSpin }),
  })
}