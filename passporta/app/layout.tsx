
import "./globals.css";
import Link from "next/link";

export const metadata = {
  title: "PassPorta — Créez vos passeports produit",
  description: "Générez des passeports produit, gérez vos DPP et passez en PRO pour les télécharger.",
};

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="fr">
      <body>
        <header className="container header">
          <div className="brand">
            <img src="/logo.svg" alt="PassPorta" />
            <h1>PassPorta</h1>
          </div>
          <nav className="nav">
            <Link href="/">Accueil</Link>
            <Link href="/app">Tableau de bord</Link>
            <Link href="/pricing">Tarifs</Link>
          </nav>
        </header>
        <main className="container">{children}</main>
        <footer className="container">© {new Date().getFullYear()} PassPorta — Tous droits réservés</footer>
      </body>
    </html>
  );
}
