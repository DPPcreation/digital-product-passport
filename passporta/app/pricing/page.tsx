
import Link from "next/link";
import UpgradeButton from "./upgrade-button";

export const dynamic = "force-dynamic";

export default function Pricing(){
  return (
    <div className="grid">
      <div className="card">
        <h2>Tarifs</h2>
        <div className="row">
          <div className="card">
            <h3>Gratuit</h3>
            <ul>
              <li>Créer des DPP illimités</li>
              <li>Prévisualisation</li>
              <li><strong>Pas</strong> de téléchargement</li>
            </ul>
          </div>
          <div className="card">
            <h3>PRO — 19,99 € / mois</h3>
            <ul>
              <li>Tout du Gratuit</li>
              <li>Téléchargements HTML illimités</li>
              <li>Support prioritaire</li>
            </ul>
            <UpgradeButton />
          </div>
        </div>
        <p className="note">Le paiement est géré par Stripe. Vous pouvez annuler à tout moment.</p>
      </div>
    </div>
  );
}
