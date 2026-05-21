import './AdviceCard.css';

function AdviceCard({ id, advice }) {
  return (
    <div className="advice-card">
      <h3>Advice #{id}</h3>
      <p>"{advice}"</p>
    </div>
  );
}

export default AdviceCard;
