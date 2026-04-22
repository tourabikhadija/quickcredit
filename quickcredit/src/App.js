import { useState } from "react";
import QuickCredit from "./assets/QuickCredit.png";
import offers from "./data/offers";
import OfferCard from "./components/OfferCard";
import "./App.css";

function App() {
  const minRate = Math.min(...offers.map(o => o.taux));

  const [selectedOffer, setSelectedOffer] = useState(null);

  return (
    <div className="app">
      <img src={QuickCredit} alt="logo" className="logo" />

      <div className="header">
        <h2 className="title">Offre disponible</h2>
        <span className="recommended">⭐ RECOMMENDED</span>
      </div>

      <div className="cards">
        {offers.map((offer) => (
          <OfferCard
            key={offer.id}
            offer={offer}
            minRate={minRate}
            onSelect={setSelectedOffer}
          />
        ))}
      </div>

       
      {selectedOffer && (
        <div>
          <h2 className="title2">Détails de l’offre</h2>
       
        <div className="global-details">
          
          <p>Durée: {selectedOffer.duree} ans</p>
          <p>
            Mensualité:{" "}
            {(selectedOffer.montant / (selectedOffer.duree * 12)).toFixed(2)} MAD
          </p>
          <p>
            Coût total:{" "}
            {(selectedOffer.montant +
              (selectedOffer.montant * selectedOffer.taux) / 100).toFixed(2)}{" "}
            MAD
          </p>
        </div>
         </div>
      )}
    </div>
  );
}

export default App;