
import Link from "next/link";
import { auth } from "@/lib/auth";
import { prisma } from "@/lib/prisma";

export default async function Dashboard(){
  const session = await auth();
  if(!session?.user){ return <div className="card"><p>Veuillez <Link href="/signin">vous connecter</Link>.</p></div>; }
  const dpps = await prisma.dpp.findMany({ where: { ownerId: (session as any).id }, orderBy: { createdAt: 'desc' } });
  const plan = (session as any).plan || 'FREE';
  return (
    <div className="grid">
      <div className="card">
        <h2>Bienvenue</h2>
        <p className="note">Plan actuel : <strong>{plan}</strong></p>
        <div style={{display:'flex',gap:12,flexWrap:'wrap',marginTop:10}}>
          <Link className="btn" href="/app/new">Créer un DPP</Link>
          {plan==='FREE' && <Link className="btn ghost" href="/pricing">Passer en PRO</Link>}
        </div>
      </div>
      <div className="card">
        <h3>Vos DPP</h3>
        <table className="table">
          <thead><tr><th>Nom</th><th>Créé le</th><th>Actions</th></tr></thead>
          <tbody>
            {dpps.map(d=> (
              <tr key={d.id}>
                <td>{d.name}</td>
                <td>{new Date(d.createdAt).toLocaleString()}</td>
                <td style={{display:'flex',gap:8}}>
                  <Link className="btn ghost" href={`/app/dpp/${d.id}`}>Ouvrir</Link>
                  {plan==='PRO' ? <a className="btn" href={`/api/dpp/${d.id}/download`}>Télécharger</a> : <span className="note">Téléchargement PRO</span>}
                </td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>
    </div>
  );
}
