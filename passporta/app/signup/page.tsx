
'use client';
import { useState } from 'react';
import { useRouter } from 'next/navigation';

export default function Signup() {
  const r = useRouter();
  const [email,setEmail]=useState('');
  const [password,setPassword]=useState('');
  const [name,setName]=useState('');

  async function onSubmit(e:any){
    e.preventDefault();
    const res = await fetch('/api/signup', {method:'POST', headers:{'Content-Type':'application/json'}, body:JSON.stringify({email,password,name})});
    if(res.ok){ r.push('/signin'); } else { alert('Impossible de créer le compte'); }
  }
  return (
    <div className="card">
      <h2>Créer un compte</h2>
      <form onSubmit={onSubmit}>
        <label className="label">Nom</label>
        <input className="input" value={name} onChange={e=>setName(e.target.value)} placeholder="Votre nom" />
        <label className="label">Email</label>
        <input className="input" type="email" value={email} onChange={e=>setEmail(e.target.value)} placeholder="vous@exemple.com" required />
        <label className="label">Mot de passe</label>
        <input className="input" type="password" value={password} onChange={e=>setPassword(e.target.value)} placeholder="min. 6 caractères" required />
        <div style={{marginTop:12}}>
          <button className="btn" type="submit">Créer un compte</button>
        </div>
      </form>
    </div>
  );
}
