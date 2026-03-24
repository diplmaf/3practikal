import { useState } from 'react'
import './App.css'

function App() {
  const [notes, setNotes] = useState([
    { id: 1, text: 'Изучить React хуки', color: '#FFE5B4' },
    { id: 2, text: 'Сделать практическую работу', color: '#E0F7FA' },
    { id: 3, text: 'Написать документацию', color: '#C8E6C9' }
  ])

  const [searchTerm, setSearchTerm] = useState('')
  const [newNoteText, setNewNoteText] = useState('')

  const colors = [
    '#FFE5B4', '#FFD6E0', '#E0F7FA', '#C8E6C9',
    '#FFF9C4', '#D1C4E9', '#FFCCBC', '#B2DFDB',
    '#F8BBD9', '#C5E1A5', '#FFE0B2', '#B3E5FC'
  ]

  const getRandomColor = () => colors[Math.floor(Math.random() * colors.length)]

  const addNote = () => {
    if (newNoteText.trim() === '') {
      alert('Введите текст заметки')
      return
    }
    const newNote = { id: Date.now(), text: newNoteText, color: getRandomColor() }
    setNotes([...notes, newNote])
    setNewNoteText('')
  }

  const deleteNote = (id) => setNotes(notes.filter(note => note.id !== id))

  const filteredNotes = notes.filter(note =>
    note.text.toLowerCase().includes(searchTerm.toLowerCase())
  )

  const swapFirstAndLast = () => {
    if (notes.length < 2) {
      alert('Нужно минимум 2 заметки для обмена')
      return
    }
    const newNotes = [...notes]
    const first = newNotes[0]
    const last = newNotes[newNotes.length - 1]
    newNotes[0] = last
    newNotes[newNotes.length - 1] = first
    setNotes(newNotes)
  }

  const handleKeyPress = (e) => { if (e.key === 'Enter') addNote() }

  return (
    <div className="app">
      <h1>📝 Мои заметки</h1>
      
      <div className="controls">
        <div className="search-box">
          <input
            type="text"
            placeholder="🔍 Поиск заметок..."
            value={searchTerm}
            onChange={(e) => setSearchTerm(e.target.value)}
            className="search-input"
          />
        </div>
        <button onClick={swapFirstAndLast} className="swap-btn">
          🔄 Поменять местами первую и последнюю
        </button>
      </div>

      <div className="add-note-form">
        <input
          type="text"
          placeholder="Введите текст новой заметки..."
          value={newNoteText}
          onChange={(e) => setNewNoteText(e.target.value)}
          onKeyPress={handleKeyPress}
          className="note-input"
        />
        <button onClick={addNote} className="add-btn">
          + Добавить заметку
        </button>
      </div>

      <div className="stats">
        <p>Всего заметок: {notes.length}</p>
        <p>Показано: {filteredNotes.length}</p>
      </div>

      <div className="notes-grid">
        {filteredNotes.length === 0 ? (
          <div className="empty-state">
            <p>😕 Заметок не найдено</p>
            {searchTerm && <p>Попробуйте изменить поисковый запрос</p>}
          </div>
        ) : (
          filteredNotes.map((note) => (
            <div key={note.id} className="note-card" style={{ backgroundColor: note.color }}>
              <div className="note-content">
                <p>{note.text}</p>
              </div>
              <button onClick={() => deleteNote(note.id)} className="delete-btn" title="Удалить заметку">
                ✖
              </button>
            </div>
          ))
        )}
      </div>
    </div>
  )
}

export default App