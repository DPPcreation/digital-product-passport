
import Link from "next/link";

export default function Home() {
  return (
    <div className="grid">
      <section className="card">
        <span className="badge">Mobile‑first</span>
        <h2>Créez vos passeports produit (DPP) simplement</h2>
        <p className="note">Inscrivez‑vous, créez vos DPP en quelques champs, et passez en PRO pour les télécharger sans limite.</p>
        <div style={{display:'flex',gap:12,flexWrap:'wrap',marginTop:10}}>
          <Link className="btn" href="/signup">Créer un compte</Link>
          <Link className="btn ghost" href="/signin">Se connecter</Link>
          <Link className="btn ghost" href="/pricing">Voir les tarifs</Link>
        </div>
      </section>
    </div>
  );
}
