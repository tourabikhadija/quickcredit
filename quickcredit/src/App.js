import { useState } from "react";
import QuickCredit from "./assets/QuickCredit.png";
import offers from "./data/offers";
import OfferCard from "./components/OfferCard";
import "./App.css";

function simulateEvolution(P, r, n) {
  let montant = P;
  let result = [];

  for (let i = 1; i <= n; i++) {
    let interet = montant * r;
    montant = montant + interet;

    result.push({
      annee: i,
      montant: montant,
    });
  }

  return result;
}

function simulateCapital(P, r, n) {
  let montant = P;

  for (let i = 1; i <= n; i++) {
    let interet = montant * r;
    montant = montant + interet;
  }

  return montant;
}

function App() {
  const minRate = Math.min(...offers.map(o => o.taux));

  const [selectedOffer, setSelectedOffer] = useState(null);

  const evolution = selectedOffer
    ? simulateEvolution(
        selectedOffer.montant,
        selectedOffer.taux / 100,
        selectedOffer.duree
      )
    : [];

  const total = selectedOffer
    ? simulateCapital(
        selectedOffer.montant,
        selectedOffer.taux / 100,
        selectedOffer.duree
      )
    : 0;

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
              {(selectedOffer.montant / (selectedOffer.duree * 12)).toFixed(2)}{" "}
              MAD
            </p>

            <p>
              cout total : {total.toFixed(2)} MAD
            </p>
          </div>

         <table className="evolution-table">
  <thead>
    <tr>
      <th>Année</th>
      <th>Capital</th>
    </tr>
  </thead>

  <tbody>
    {evolution.map((item) => (
      <tr key={item.annee}>
        <td>{item.annee}</td>
        <td>{item.montant.toFixed(2)} MAD</td>
      </tr>
    ))}
  </tbody>
</table>
        </div>
      )}
    </div>
  );
}

export default App;