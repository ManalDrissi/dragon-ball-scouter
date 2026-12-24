import type { Fighter, FighterDetails } from './types'

const BASE_URL = 'https://dragonball-api.com/api'

function checkResponse(response: Response) {
  if (!response.ok) {
    throw new Error(`Dragon Ball API error: ${response.status}`)
  }
}

export async function getFighters(): Promise<Fighter[]> {
  const response = await fetch(`${BASE_URL}/characters?limit=100`)
  checkResponse(response)
  const data: { items: Fighter[] } = await response.json()
  return data.items
}

// signal lets the page cancel this request when the user opens another fighter,
// so a slow response cannot replace the new one
export async function getFighter(
  id: number,
  signal?: AbortSignal,
): Promise<FighterDetails | null> {
  const response = await fetch(`${BASE_URL}/characters/${id}`, { signal })
  // The API answers 400 instead of 404 when the id doesn't exist
  if (response.status === 400 || response.status === 404) return null
  checkResponse(response)
  return response.json()
}
