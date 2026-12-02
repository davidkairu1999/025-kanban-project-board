export const columns = ['To Do', 'In Progress', 'Done'] as const
export const priorities = ['Low', 'Medium', 'High'] as const
export type Column = typeof columns[number]
export type Priority = typeof priorities[number]
export interface Card { id: string; title: string; description: string; priority: Priority; column: Column }
export interface Board { version: 1; cards: Card[] }
export type Action = { type: 'add'; card: Card } | { type: 'edit'; id: string; title: string; description: string; priority: Priority } | { type: 'delete'; id: string } | { type: 'move'; id: string; column: Column; beforeId?: string } | { type: 'reorder'; id: string; direction: -1 | 1 }
export const storageKey = 'project100:025:board:v1'
export const isColumn = (value: unknown): value is Column => columns.some(column => column === value)
export const isPriority = (value: unknown): value is Priority => priorities.some(priority => priority === value)
export const validId = (value: unknown): value is string => typeof value === 'string' && /^[0-9a-f]{8}-[0-9a-f]{4}-4[0-9a-f]{3}-[89ab][0-9a-f]{3}-[0-9a-f]{12}$/i.test(value)
const record = (value: unknown): value is Record<string, unknown> => typeof value === 'object' && value !== null && !Array.isArray(value)
export function isCard(value: unknown): value is Card {
  return record(value) && validId(value.id) && typeof value.title === 'string' && value.title.trim().length > 0 && value.title.length <= 100
    && typeof value.description === 'string' && value.description.length <= 600 && isPriority(value.priority) && isColumn(value.column)
}
export function parseBoard(raw: string): Board {
  const value: unknown = JSON.parse(raw)
  if (!record(value) || value.version !== 1 || !Array.isArray(value.cards) || value.cards.length > 500 || !value.cards.every(isCard) || new Set(value.cards.map(card => card.id)).size !== value.cards.length) throw new Error('Unsupported or malformed board. Existing storage has been preserved.')
  return { version: 1, cards: value.cards }
}
export function seedBoard(): Board {
  return { version: 1, cards: [
    { id: '02500000-0000-4000-8000-000000000001', title: 'Sketch the welcome screen', description: 'Explore a warm introduction for our fictional studio app.', priority: 'High', column: 'To Do' },
    { id: '02500000-0000-4000-8000-000000000002', title: 'Map keyboard journeys', description: 'Start with the first Tab press. Make the next step feel obvious.', priority: 'Medium', column: 'To Do' },
    { id: '02500000-0000-4000-8000-000000000003', title: 'Gather color inspiration', description: 'A small palette with enough contrast for everyday reading.', priority: 'Low', column: 'To Do' },
    { id: '02500000-0000-4000-8000-000000000004', title: 'Build the project cards', description: 'Give every idea a title, a little context and a clear next step.', priority: 'High', column: 'In Progress' },
    { id: '02500000-0000-4000-8000-000000000005', title: 'Refine the spacing scale', description: 'Test the rhythm at mobile, tablet and desktop widths.', priority: 'Medium', column: 'In Progress' },
    { id: '02500000-0000-4000-8000-000000000006', title: 'Write a tiny project brief', description: 'Keep the scope focused. These are fictional demonstration cards.', priority: 'Low', column: 'Done' },
  ] }
}
export function reducer(board: Board, action: Action): Board {
  switch (action.type) {
    case 'add': return !isCard(action.card) || board.cards.length >= 500 || board.cards.some(card => card.id === action.card.id) ? board : { ...board, cards: [...board.cards, { ...action.card }] }
    case 'edit': {
      if (!action.title.trim() || action.title.trim().length > 100 || action.description.length > 600 || !isPriority(action.priority)) return board
      return { ...board, cards: board.cards.map(card => card.id === action.id ? { ...card, title: action.title.trim(), description: action.description, priority: action.priority } : card) }
    }
    case 'delete': return { ...board, cards: board.cards.filter(card => card.id !== action.id) }
    case 'move': {
      const moving = board.cards.find(card => card.id === action.id)
      if (!moving || !isColumn(action.column) || action.beforeId === action.id) return board
      const cards = board.cards.filter(card => card.id !== action.id)
      const target = action.beforeId ? cards.findIndex(card => card.id === action.beforeId && card.column === action.column) : -1
      cards.splice(target < 0 ? cards.length : target, 0, { ...moving, column: action.column })
      return { ...board, cards }
    }
    case 'reorder': {
      const card = board.cards.find(item => item.id === action.id)
      if (!card) return board
      const group = board.cards.filter(item => item.column === card.column)
      const position = group.findIndex(item => item.id === action.id)
      const neighbor = group[position + action.direction]
      if (!neighbor) return board
      const cards = [...board.cards]
      const a = cards.findIndex(item => item.id === card.id), b = cards.findIndex(item => item.id === neighbor.id)
      ;[cards[a], cards[b]] = [cards[b], cards[a]]
      return { ...board, cards }
    }
  }
}
export function filterCards(cards: readonly Card[], search: string, priority: Priority | 'All'): Card[] {
  const query = search.trim().toLocaleLowerCase()
  return cards.filter(card => (priority === 'All' || card.priority === priority) && `${card.title} ${card.description}`.toLocaleLowerCase().includes(query))
}
export function loadBoard(): { board: Board; raw: string | null; error: string } {
  try { const raw = localStorage.getItem(storageKey); return { board: raw === null ? seedBoard() : parseBoard(raw), raw, error: '' } }
  catch { return { board: { version: 1, cards: [] }, raw: null, error: 'The saved board could not be read. Existing data is preserved; editing is paused. Repair storage or allow access, then reload.' } }
}
export function saveBoard(board: Board, previous: string | null): string {
  if (localStorage.getItem(storageKey) !== previous) throw new Error('Another tab changed this board. Reload to see its version before editing again.')
  const raw = JSON.stringify(board)
  localStorage.setItem(storageKey, raw)
  return raw
}
