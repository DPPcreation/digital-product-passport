
import { NextRequest } from "next/server";
import { auth } from "@/lib/auth";
import { prisma } from "@/lib/prisma";

export async function GET(req: NextRequest, { params }: { params: { id: string } }){
  const session = await auth();
  if(!session?.user?.email) return new Response("Unauthorized", { status: 401 });
  const user = await prisma.user.findUnique({ where: { email: session.user.email } });
  if(!user || user.plan !== 'PRO') return new Response("Upgrade required", { status: 402 });
  const d = await prisma.dpp.findFirst({ where: { id: params.id, ownerId: user.id } });
  if(!d) return new Response("Not found", { status: 404 });

  const updated = new Date().toISOString().slice(0,10);
  const img = d.photoB64 ? `<img style="max-width:100%;border:1px solid #ccc;border-radius:12px" src="${d.photoB64}" alt="${d.name}">` : '';
  const html = `<!doctype html><html lang="fr"><meta charset="utf-8"><meta name="viewport" content="width=device-width, initial-scale=1">
<title>DPP — ${d.name}</title>
<style>body{font-family:system-ui,Inter,Arial,sans-serif;margin:0;padding:24px;background:#0b1020;color:#e5e7eb}
.card{background:#0f1426;border:1px solid #233058;border-radius:14px;padding:18px;max-width:900px;margin:0 auto}
.kv{display:grid;grid-template-columns:1fr 1fr;gap:8px}@media(max-width:720px){.kv{grid-template-columns:1fr}}
.badge{display:inline-block;padding:6px 10px;border:1px dashed #233058;border-radius:999px;color:#94a3b8}
a{color:#93c5fd}</style>
<div class="card"><span class="badge">Passeport produit • MAJ ${updated}</span>
<h1>${d.name}</h1>
<div style="display:grid;grid-template-columns:1fr 1fr;gap:12px"><div>${img}</div>
<div class="kv">
<div><strong>Marque</strong><div>${d.brand||''}</div></div>
<div><strong>SKU</strong><div>${d.sku||''}</div></div>
<div><strong>Origine / Usine</strong><div>${d.origin||''}</div></div>
<div><strong>Composition</strong><div>${d.composition||''}</div></div>
<div><strong>Certifications</strong><div>${d.certs||''}</div></div>
<div><strong>Entretien</strong><div>${d.care||''}</div></div>
<div><strong>Garantie</strong><div>${d.warranty||''}</div></div>
<div><strong>Reprise / SAV</strong><div>${d.takeback||''}</div></div>
</div></div></div>`;

  return new Response(html, {
    headers: {
      "Content-Type": "text/html; charset=utf-8",
      "Content-Disposition": `attachment; filename="index.html"`
    }
  });
}
