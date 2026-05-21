import React, { useState, useEffect } from 'react';
import { Link } from 'react-router-dom';
import api from '../services/api';
import AdviceCard from '../components/AdviceCard';
import SearchInput from '../components/SearchInput';
import Button from '../components/Button';
import './Home.css';

function Home() {
  const [randomAdvice, setRandomAdvice] = useState(null);
  const [loadingRandom, setLoadingRandom] = useState(true);
  const [errorRandom, setErrorRandom] = useState(false);

  const [searchQuery, setSearchQuery] = useState('');
  const [searchResults, setSearchResults] = useState([]);
  const [loadingSearch, setLoadingSearch] = useState(false);
  const [errorSearch, setErrorSearch] = useState('');

  const fetchRandomAdvice = async () => {
    setLoadingRandom(true);
    setErrorRandom(false);
    try {
      const response = await api.get(`advice?t=${new Date().getTime()}`);
      setRandomAdvice(response.data.slip);
    } catch (err) {
      setErrorRandom(true);
    } finally {
      setLoadingRandom(false);
    }
  };

  useEffect(() => {
    fetchRandomAdvice();
  }, []);

  const handleSearch = async () => {
    if (!searchQuery.trim()) return;

    setLoadingSearch(true);
    setErrorSearch('');
    setSearchResults([]);

    try {
      const response = await api.get(`advice/search/${searchQuery}`);
      if (response.data.message) {
        setErrorSearch('Conselho não encontrado');
      } else if (response.data.slips) {
        setSearchResults(response.data.slips);
      }
    } catch (err) {
      setErrorSearch('Erro ao buscar conselhos');
    } finally {
      setLoadingSearch(false);
    }
  };

  return (
    <div className="home-container">
      <h1>Advice Hub</h1>

      <section>
        {loadingRandom ? (
          <p className="loading">Carregando conselho...</p>
        ) : errorRandom ? (
          <p className="error">Erro ao carregar conselho. Tente novamente.</p>
        ) : (
          randomAdvice && (
            <div>
              <AdviceCard id={randomAdvice.id} advice={randomAdvice.advice} />
              <Button onClick={fetchRandomAdvice}>Gerar Novo Conselho</Button>
            </div>
          )
        )}
      </section>

      <section className="search-section">
        <SearchInput
          value={searchQuery}
          onChange={setSearchQuery}
          placeholder="Buscar conselhos..."
        />
        <Button onClick={handleSearch} disabled={loadingSearch}>
          Buscar
        </Button>
      </section>

      {loadingSearch && <p className="loading">Buscando...</p>}
      {errorSearch && <p className="error">{errorSearch}</p>}

      {searchResults.length > 0 && (
        <section className="search-results">
          <h2>Resultados da Busca:</h2>
          {searchResults.map((slip) => (
            <Link key={slip.id} to={`/advice/${slip.id}`} className="result-item">
              <AdviceCard id={slip.id} advice={slip.advice} />
            </Link>
          ))}
        </section>
      )}
    </div>
  );
}

export default Home;
