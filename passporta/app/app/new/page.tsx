
'use client';
import { useState } from 'react';
import { useRouter } from 'next/navigation';

export default function NewDpp(){
  const r = useRouter();
  const [form,setForm]=useState<any>({});
  const [file,setFile]=useState<File|null>(null);
  const [preview,setPreview]=useState<string>('');

  function onChange(e:any){
    setForm({...form,[e.target.name]:e.target.value});
  }
  async function onFile(e:any){
    const f = e.target.files?.[0];
    if(!f) return;
    if(f.size > 2*1024*1024){ alert('Image max 2 Mo'); return; }
    const b64 = await f.arrayBuffer().then(b=>`data:${f.type};base64,`+btoa(String.fromCharCode(...new Uint8Array(b))));
    setFile(f);
    setForm({...form, photoB64:b64});
  }
  function renderHTML(){
    const d = { ...form };
    const updated = new Date().toISOString().slice(0,10);
    const img = d.photoB64 ? `<img style="max-width:100%;border:1px solid #ccc;border-radius:12px" src="${d.photoB64}" alt="${d.name}">` : '';
    return `<!doctype html><html lang="fr"><meta charset="utf-8"><meta name="viewport" content="width=device-width, initial-scale=1">
<title>DPP — ${d.name||''}</title>
<style>body{font-family:system-ui,Inter,Arial,sans-serif;margin:0;padding:24px;background:#0b1020;color:#e5e7eb}
.card{background:#0f1426;border:1px solid #233058;border-radius:14px;padding:18px;max-width:900px;margin:0 auto}
.kv{display:grid;grid-template-columns:1fr 1fr;gap:8px}@media(max-width:720px){.kv{grid-template-columns:1fr}}
.badge{display:inline-block;padding:6px 10px;border:1px dashed #233058;border-radius:999px;color:#94a3b8}
a{color:#93c5fd}</style>
<div class="card"><span class="badge">Passeport produit • MAJ ${updated}</span>
<h1>${d.name||''}</h1>
<div style="display:grid;grid-template-columns:1fr 1fr;gap:12px"><div>${img}</div>
<div class="kv">
<div><strong>Marque</strong><div>${d.brand||''}</div></div>
<div><strong>SKU</strong><div>${d.sku||''}</div></div>
<div><strong>Origine / Usine</strong><div>${d.origin||''}</div></div>
<div><strong>Composition</strong><div>${d.composition||''}</div></div>
<div><strong>Certifications</strong><div>${d.certs||''}</div></div>
<div><strong>Entretien</strong><div>${d.care||''}</div></div>
<div><strong>Garantie</strong><div>${d.warranty||''}</div></div>
<div><strong>Programme reprise / SAV</strong><div>${d.takeback||''}</div></div>
</div></div></div>`;
  }
  async function save(){
    const res = await fetch('/api/dpp/create', {method:'POST', headers:{'Content-Type':'application/json'}, body:JSON.stringify(form)});
    if(!res.ok){ alert('Erreur'); return; }
    const d = await res.json();
    r.push('/app/dpp/'+d.id);
  }

  return (
    <div className="card">
      <h2>Nouveau DPP</h2>
      <div className="row">
        <div>
          <label className="label">Nom du produit *</label>
          <input className="input" name="name" onChange={onChange} required />
        </div>
        <div>
          <label className="label">Photo (upload)</label>
          <input className="input" type="file" accept="image/*" onChange={onFile} />
        </div>
      </div>
      <div className="row">
        <div>
          <label className="label">SKU</label>
          <input className="input" name="sku" onChange={onChange} />
        </div>
        <div>
          <label className="label">Marque</label>
          <input className="input" name="brand" onChange={onChange} />
        </div>
      </div>
      <label className="label">Composition</label>
      <textarea className="input" name="composition" rows={2} onChange={onChange} />
      <div className="row">
        <div>
          <label className="label">Origine / Usine</label>
          <input className="input" name="origin" onChange={onChange} />
        </div>
        <div>
          <label className="label">Certifications</label>
          <input className="input" name="certs" onChange={onChange} />
        </div>
      </div>
      <label className="label">Entretien</label>
      <textarea className="input" name="care" rows={2} onChange={onChange} />
      <div className="row">
        <div>
          <label className="label">Garantie</label>
          <input className="input" name="warranty" onChange={onChange} />
        </div>
        <div>
          <label className="label">Programme reprise / SAV (URL)</label>
          <input className="input" name="takeback" onChange={onChange} />
        </div>
      </div>
      <div style={{display:'flex',gap:12,marginTop:12,flexWrap:'wrap'}}>
        <button className="btn" onClick={save}>Enregistrer</button>
        <button className="btn ghost" onClick={()=>setPreview(renderHTML())}>Prévisualiser</button>
      </div>
      {preview && <div className="card" style={{marginTop:12}}><div dangerouslySetInnerHTML={{__html:preview}} /></div>}
    </div>
  );
}
