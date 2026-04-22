import "./OfferCard.css";

export default function OfferCard({ offer, minRate, onSelect }) {
  if (!offer) return null;

  return (
    <div className={`card ${offer.taux === minRate ? "recommended" : ""}`}>
      {offer.taux === minRate && <span className="star">⭐</span>}

      <h3>{offer.provider}</h3>

      <p>Montant</p>
      <strong>{offer.montant} MAD</strong>

      <p>Taux</p>
      <strong>{offer.taux}%</strong>
      <button onClick={() => onSelect(offer)}>
        Voir détails
      </button>
    </div>
  );
}