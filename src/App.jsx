import { useEffect, useState } from 'react';
import './App.css';
import CharacterList from './components/CharacterList';
import Pagination from './components/Pagination';
import SearchBar from './components/SearchBar';

import { getCharacters } from './api/characters';

function App() {
  const [characters, setCharacters] = useState([]);
  const [name, setName] = useState('');
  const [status, setStatus] = useState('');
  const [page, setPage] = useState(1);
  const [totalPages, setTotalPages] = useState(1);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState('');


  useEffect(() => {
    loadCharacters();
  }, [name, status, page]);

  async function loadCharacters() {
    setLoading(true);
    setError('');

    try {
      const data = await getCharacters({ name, status, page });
      setCharacters(data.results);
      setTotalPages(data.info?.pages ?? 1);
    } catch (error) {
      setError(error.message);
      setCharacters([]);
    } finally {
      setLoading(false);
    }
  }

  function handleSearch(searchName) {
    setName(searchName);
    setPage(1);
  }

  function previousPage() {
    setPage((currentPage) => Math.max(1, currentPage - 1));
  }

  function nextPage() {
    setPage((currentPage) => Math.min(totalPages, currentPage + 1));
  }



  return (
    <main className="app">
      <SearchBar onSearch={handleSearch} />

      <label htmlFor="status-filter">Статус</label>
      <select
        id="status-filter"
        value={status}
        onChange={(event) => {
          setStatus(event.target.value);
          setPage(1);
        }}
      >
        <option value="">Усі</option>
        <option value="alive">Живі</option>
        <option value="dead">Мертві</option>
        <option value="unknown">Невідомо</option>
      </select>

      {loading && <p>Завантаження...</p>}

      {error && (
        <div role="alert">
          <p>{error}</p>
          <button onClick={loadCharacters}>Повторити</button>
        </div>
      )}

      {!loading && !error && characters.length === 0 && (
        <p>Нічого не знайдено</p>
      )}



      <CharacterList characters={characters} />

      <Pagination
        cur_page={page}
        all_pages={totalPages}
        onPrevious={previousPage}
        onNext={nextPage}
      />
    </main>
  )
}

export default App
