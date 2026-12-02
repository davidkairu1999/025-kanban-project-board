import { useRef, useState } from 'react'
import type { FormEvent, DragEvent } from 'react'
import { columns, priorities, isColumn, isPriority, loadBoard, saveBoard, reducer, filterCards } from './board'
import type { Action, Card, Column, Priority } from './board'
import './styles.css'

interface Editor { id: string | null; title: string; description: string; priority: Priority; column: Column }
const blankEditor = (): Editor => ({ id: null, title: '', description: '', priority: 'Medium', column: 'To Do' })
const dragType = 'application/x-project100-025-card'
export default function App() {
  const [initial] = useState(loadBoard)
  const [board, setBoard] = useState(initial.board)
  const raw = useRef(initial.raw)
  const [saveError, setSaveError] = useState('')
  const [notice, setNotice] = useState('Your board is ready.')
  const [query, setQuery] = useState('')
  const [priority, setPriority] = useState<Priority | 'All'>('All')
  const [editor, setEditor] = useState<Editor | null>(null)
  const [formError, setFormError] = useState('')
  const [dragging, setDragging] = useState<string | null>(null)
  const titleRef = useRef<HTMLInputElement>(null)
  const newButton = useRef<HTMLButtonElement>(null)
  const filtered = query.trim() !== '' || priority !== 'All'
  const visible = filterCards(board.cards, query, priority)
  const locked = !!initial.error

  function persist(next = board) {
    try { raw.current = saveBoard(next, raw.current); setSaveError(''); return true }
    catch (error) { setSaveError(error instanceof Error && error.message.includes('Another tab') ? error.message : 'Changes are kept in this tab but could not be saved. Check browser storage and retry before closing.'); return false }
  }
  function update(action: Action, message: string) {
    if (locked) return
    const next = reducer(board, action)
    setBoard(next); persist(next); setNotice(message)
  }
  function startEditor(card?: Card) {
    setEditor(card ? { ...card } : blankEditor()); setFormError('')
    requestAnimationFrame(() => titleRef.current?.focus())
  }
  function closeEditor() { setEditor(null); setFormError(''); newButton.current?.focus() }
  function submit(event: FormEvent) {
    event.preventDefault()
    if (!editor) return
    if (!editor.title.trim()) { setFormError('Give the card a title.'); titleRef.current?.focus(); return }
    if (editor.id) update({ type: 'edit', id: editor.id, title: editor.title, description: editor.description, priority: editor.priority }, `Updated ${editor.title.trim()}.`)
    else if (board.cards.length >= 500) { setFormError('This local board supports up to 500 cards. Remove a card before adding another.'); return }
    else update({ type: 'add', card: { ...editor, id: crypto.randomUUID(), title: editor.title.trim() } }, `Created ${editor.title.trim()}.`)
    closeEditor()
  }
  function move(card: Card, column: Column) { update({ type: 'move', id: card.id, column }, `Moved ${card.title} to ${column}. It is last in that column.`) }
  function drop(event: DragEvent, column: Column, beforeId?: string) {
    event.preventDefault(); event.stopPropagation()
    if (filtered || locked) return
    const id = event.dataTransfer.getData(dragType)
    const card = board.cards.find(item => item.id === id)
    if (card) update({ type: 'move', id, column, beforeId }, `Moved ${card.title} in ${column}.`)
    setDragging(null)
  }
  return <>
    <a className="skip-link" href="#board">Skip to board</a>
    <header className="topbar"><a className="brand" href="#board"><span className="brand-icon" aria-hidden="true">m</span>moment<span className="brand-caption">A little progress, every day.</span></a><span className="local-label">LOCAL WORKSPACE</span><span className="avatar" aria-label="Fictional studio workspace">S</span></header>
    <div className="workspace">
      <aside className="sidebar" aria-label="Workspace overview"><div className="studio"><span className="studio-icon" aria-hidden="true">S</span><div><strong>Studio playground</strong><small>Fictional demo workspace</small></div></div><a className="sidebar-link active" href="#board"><span aria-hidden="true">▦</span> Project board <span>{board.cards.length}</span></a><div className="sidebar-section"><p className="eyebrow">A GOOD RHYTHM</p><h2>Small steps.<br />Clear direction.</h2><p>Keep your next idea in view. Make space for the work that matters.</p><div className="sidebar-art" aria-hidden="true"><i /><i /><i /></div></div><div className="sidebar-bottom"><strong>Just this browser.</strong><p>No account, cloud sync or remote team. Your cards stay on this device.</p></div></aside>
      <main>
        <div className="breadcrumb">Workspace <span aria-hidden="true">/</span> Studio playground</div>
        <div className="board-heading"><div><p className="eyebrow">MAKE SOMETHING GOOD</p><h1>The studio board<span>.</span></h1><p>A home for little ideas and meaningful progress.</p></div><button ref={newButton} className="button primary" disabled={locked} onClick={() => startEditor()}><span aria-hidden="true">+</span> New card</button></div>
        <div className="board-summary"><div><strong>{board.cards.filter(card => card.column === 'Done').length}</strong><span>done</span></div><div><strong>{board.cards.filter(card => card.column === 'In Progress').length}</strong><span>in motion</span></div><div className="summary-note">Synthetic starter cards. Make this local board your own.</div></div>
        {initial.error && <div className="error-banner" role="alert"><strong>Storage needs attention</strong><p>{initial.error}</p></div>}
        {saveError && <div className="error-banner" role="alert"><strong>Not saved</strong><p>{saveError}</p><button className="button" onClick={() => { if (persist()) setNotice('Your changes are saved in this browser.') }}>Retry save</button></div>}
        {editor && <section className="editor" aria-labelledby="editor-heading"><div className="editor-heading"><h2 id="editor-heading">{editor.id ? 'Edit card' : 'A new beginning'}</h2><button className="text-button" onClick={closeEditor}>Cancel</button></div><form onSubmit={submit} noValidate><label>Title<input ref={titleRef} value={editor.title} maxLength={100} aria-invalid={!!formError} aria-describedby={formError ? 'form-error' : undefined} onChange={event => setEditor({ ...editor, title: event.target.value })} /></label><label>Description<textarea value={editor.description} maxLength={600} rows={3} onChange={event => setEditor({ ...editor, description: event.target.value })} /></label><div className="form-row"><label>Priority<select value={editor.priority} onChange={event => { if (isPriority(event.target.value)) setEditor({ ...editor, priority: event.target.value }) }}>{priorities.map(item => <option key={item}>{item}</option>)}</select></label>{!editor.id && <label>Column<select value={editor.column} onChange={event => { if (isColumn(event.target.value)) setEditor({ ...editor, column: event.target.value }) }}>{columns.map(item => <option key={item}>{item}</option>)}</select></label>}</div>{formError && <p id="form-error" className="form-error" role="alert">{formError}</p>}<button className="button primary" type="submit">{editor.id ? 'Save changes' : 'Create card'}</button></form></section>}
        <div className="toolbar"><label className="search-label"><span className="sr-only">Search cards</span><span aria-hidden="true">⌕</span><input type="search" value={query} onChange={event => setQuery(event.target.value)} placeholder="Find a card..." /></label><label className="priority-filter">Priority<select value={priority} onChange={event => { if (event.target.value === 'All' || isPriority(event.target.value)) setPriority(event.target.value) }}><option value="All">All priorities</option>{priorities.map(item => <option key={item}>{item}</option>)}</select></label>{filtered && <button className="text-button" onClick={() => { setQuery(''); setPriority('All') }}>Reset filters</button>}<span className="view-label">Board view</span></div>
        <div className="board-guidance"><p>{filtered ? 'Filters are active. Reordering and dragging are paused; moving a card appends it to the full destination column.' : 'Drag a card onto another to place it before that card, or into a column to place it last. Move and order controls work with keyboard and touch.'}</p><span>{visible.length} of {board.cards.length} cards visible</span></div>
        <div id="board" className="board" tabIndex={-1}>{columns.map((column, columnIndex) => {
          const fullColumn = board.cards.filter(card => card.column === column)
          const cards = visible.filter(card => card.column === column)
          return <section key={column} className={`column column-${columnIndex}`} aria-labelledby={`column-${columnIndex}-title`} onDragOver={event => { if (!filtered && !locked) event.preventDefault() }} onDrop={event => drop(event, column)}>
            <div className="column-header"><h2 id={`column-${columnIndex}-title`}><span className="column-mark" aria-hidden="true" />{column}</h2><span className="column-count" aria-label={`${cards.length} visible of ${fullColumn.length} cards`}>{filtered ? `${cards.length}/${fullColumn.length}` : cards.length}</span></div>
            <div className="column-cards">{cards.map(card => {
              const index = fullColumn.findIndex(item => item.id === card.id)
              return <article className={`card${dragging === card.id ? ' dragging' : ''}`} key={card.id} aria-labelledby={`title-${card.id}`} draggable={!filtered && !locked} onDragStart={event => { event.dataTransfer.setData(dragType, card.id); event.dataTransfer.effectAllowed = 'move'; setDragging(card.id) }} onDragEnd={() => setDragging(null)} onDragOver={event => { if (!filtered && !locked) event.preventDefault() }} onDrop={event => drop(event, column, card.id)}>
                <div className="card-meta"><span className={`priority priority-${card.priority.toLowerCase()}`}>{card.priority} priority</span><span className="grip" aria-hidden="true">⠿</span></div><h3 id={`title-${card.id}`}>{card.title}</h3>{card.description && <p className="card-description">{card.description}</p>}
                <div className="card-actions"><button className="text-button" disabled={locked} onClick={() => startEditor(card)} aria-label={`Edit ${card.title}`}>Edit</button><button className="text-button delete-button" disabled={locked} onClick={() => { if (window.confirm(`Delete “${card.title}”? This cannot be undone.`)) update({ type: 'delete', id: card.id }, `Deleted ${card.title}.`) }} aria-label={`Delete ${card.title}`}>Delete</button></div>
                <div className="card-movement"><label><span className="sr-only">Move {card.title}</span><select aria-label={`Move ${card.title}`} disabled={locked} value={card.column} onChange={event => { if (isColumn(event.target.value)) move(card, event.target.value) }}>{columns.map(item => <option key={item} value={item}>{item}</option>)}</select></label><div className="order-controls"><button disabled={filtered || locked || index === 0} onClick={() => update({ type: 'reorder', id: card.id, direction: -1 }, `Moved ${card.title} earlier in ${column}.`)} aria-label={`Move ${card.title} up`}>↑</button><button disabled={filtered || locked || index === fullColumn.length - 1} onClick={() => update({ type: 'reorder', id: card.id, direction: 1 }, `Moved ${card.title} later in ${column}.`)} aria-label={`Move ${card.title} down`}>↓</button></div></div>
              </article>
            })}{cards.length === 0 && <div className="empty-column"><span aria-hidden="true">+</span><h3>{filtered ? 'No matching cards' : 'Room for a new idea'}</h3><p>{filtered ? 'Try another search or reset your filters.' : 'Move a card here or create something new.'}</p></div>}</div>
            <button className="add-column" disabled={locked} onClick={() => { startEditor(); setEditor({ ...blankEditor(), column }) }}>+ Add to {column}</button>
          </section>
        })}</div>
        <footer className="board-footer"><p role="status">{notice}</p><span>{locked ? 'Storage unavailable' : saveError ? 'Unsaved changes' : 'Local board · browser storage'}</span></footer>
      </main>
    </div>
  </>
}
