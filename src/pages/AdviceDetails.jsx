import React, { useState, useEffect } from 'react';
import { useParams, useNavigate } from 'react-router-dom';
import api from '../services/api';
import AdviceCard from '../components/AdviceCard';
import Button from '../components/Button';
import './AdviceDetails.css';

function AdviceDetails() {
  const { id } = useParams();
  const navigate = useNavigate();

  const [advice, setAdvice] = useState(null);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(false);

  useEffect(() => {
    const fetchAdvice = async () => {
      setLoading(true);
      setError(false);
      try {
        const response = await api.get(`advice/${id}`);
        if (response.data.message) {
          setError(true);
        } else {
          setAdvice(response.data.slip);
        }
      } catch (err) {
        setError(true);
      } finally {
        setLoading(false);
      }
    };

    fetchAdvice();
  }, [id]);

  return (
    <div className="details-container">
      <h2>Detalhes do Conselho</h2>

      {loading ? (
        <p className="loading">Carregando conselho...</p>
      ) : error || !advice ? (
        <p className="error">Conselho não encontrado.</p>
      ) : (
        <AdviceCard id={advice.id} advice={advice.advice} />
      )}

      <Button onClick={() => navigate('/')}>Voltar para a Home</Button>
    </div>
  );
}

export default AdviceDetails;
