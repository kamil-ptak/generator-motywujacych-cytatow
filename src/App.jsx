import { useState } from 'react'
import './App.css'

function App() {
  const [quotes, setQuotes] = useState([
    "Jedynym ograniczeniem jest Twoja wyobraźnia",
    "Sukces to suma małych wysiłków powtarzanych dzień po dniu",
    "Nie czekaj na doskonały moment, po prostu zacznij",
    "Każdy ekspert był kiedyś początkującym"
  ])
  const [currentQuote, setCurrentQuote] = useState(null)
  const [inputValue, setInputValue] = useState('')

  const handleRandomQuote = () => {
    const randomIndex = Math.floor(Math.random() * quotes.length)
    setCurrentQuote(quotes[randomIndex])
  }

  const handleInputChange = (e) => {
    setInputValue(e.target.value)
  }

  const handleAddQuote = () => {
    if (inputValue.trim() === '') {
      alert('Nie można dodać pustego cytatu!')
      return
    }
    setQuotes([...quotes, inputValue])
    setInputValue('')
    alert('Cytat został dodany!')
  }

  return (
    <div className="app">
      <h1>Generator Cytatów Motywacyjnych</h1>
      
      <div className="quote-section">
        <button onClick={handleRandomQuote}>
          Pokaż losowy cytat
        </button>
        
        {currentQuote && (
          <div className="quote-display">
            <p>"{currentQuote}"</p>
          </div>
        )}
      </div>

      <div className="add-quote-section">
        <h2>Dodaj własny cytat</h2>
        <input
          type="text"
          value={inputValue}
          onChange={handleInputChange}
          placeholder="Wpisz swój cytat..."
        />
        <button onClick={handleAddQuote}>
          Dodaj cytat
        </button>
      </div>

      <div className="stats">
        <p>Liczba cytatów w kolekcji: {quotes.length}</p>
      </div>
    </div>
  )
}

export default App
