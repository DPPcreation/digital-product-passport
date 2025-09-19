
'use client';
import { useState } from 'react';
import { useRouter } from 'next/navigation';

export default function Signin() {
  const r = useRouter();
  const [email,setEmail]=useState('');
  const [password,setPassword]=useState('');

  async function onSubmit(e:any){
    e.preventDefault();
    const res = await fetch('/api/signin', {method:'POST', headers:{'Content-Type':'application/json'}, body:JSON.stringify({email,password})});
    if(res.ok){ r.push('/app'); } else { alert('Identifiants invalides'); }
  }
  return (
    <div className="card">
      <h2>Se connecter</h2>
      <form onSubmit={onSubmit}>
        <label className="label">Email</label>
        <input className="input" type="email" value={email} onChange={e=>setEmail(e.target.value)} required />
        <label className="label">Mot de passe</label>
        <input className="input" type="password" value={password} onChange={e=>setPassword(e.target.value)} required />
        <div style={{marginTop:12}}>
          <button className="btn" type="submit">Se connecter</button>
        </div>
      </form>
    </div>
  );
}
