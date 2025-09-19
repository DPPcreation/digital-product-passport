
'use client';
export default function UpgradeButton(){
  async function go(){
    const res = await fetch('/api/stripe/checkout', { method:'POST' });
    const { url } = await res.json();
    if(url) location.href = url; else alert('Paiement indisponible');
  }
  return <button className="btn" onClick={go}>Passer en PRO</button>;
}
