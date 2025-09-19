
import { prisma } from "@/lib/prisma";
import { auth } from "@/lib/auth";
import Link from "next/link";

export default async function DppPage({ params }: { params: { id: string } }){
  const session = await auth();
  if(!session?.user){ return <div className="card"><p>Veuillez <Link href="/signin">vous connecter</Link>.</p></div>; }
  const d = await prisma.dpp.findFirst({ where: { id: params.id, ownerId: (session as any).id } });
  if(!d){ return <div className="card">Introuvable</div>; }
  const plan = (session as any).plan || 'FREE';
  return (
    <div className="grid">
      <div className="card">
        <h2>{d.name}</h2>
        <p className="note">Créé le {new Date(d.createdAt).toLocaleString()}</p>
        {d.photoB64 && <img src={d.photoB64} alt={d.name} style={{maxWidth:'320px',border:'1px solid #233058',borderRadius:12}} />}
        <div className="row" style={{marginTop:12}}>
          <div><strong>Marque</strong><div>{d.brand}</div></div>
          <div><strong>SKU</strong><div>{d.sku}</div></div>
          <div><strong>Origine</strong><div>{d.origin}</div></div>
          <div><strong>Composition</strong><div>{d.composition}</div></div>
          <div><strong>Certifications</strong><div>{d.certs}</div></div>
          <div><strong>Entretien</strong><div>{d.care}</div></div>
          <div><strong>Garantie</strong><div>{d.warranty}</div></div>
          <div><strong>Reprise / SAV</strong><div>{d.takeback}</div></div>
        </div>
        <div style={{display:'flex',gap:12,marginTop:12,flexWrap:'wrap'}}>
          {plan==='PRO' ? <a className="btn" href={`/api/dpp/${d.id}/download`}>Télécharger (HTML)</a> : <Link className="btn" href="/pricing">Passer en PRO pour télécharger</Link>}
        </div>
      </div>
    </div>
  );
}
