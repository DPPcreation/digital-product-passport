
import { NextRequest } from "next/server";
import Stripe from "stripe";
import { prisma } from "@/lib/prisma";

export async function POST(req: NextRequest){
  const sig = req.headers.get('stripe-signature') as string;
  const buf = await req.arrayBuffer();
  const stripe = new Stripe(process.env.STRIPE_SECRET_KEY!);
  let event: Stripe.Event;
  try{
    event = stripe.webhooks.constructEvent(Buffer.from(buf), sig, process.env.STRIPE_WEBHOOK_SECRET!);
  }catch(err:any){
    return new Response(`Webhook Error: ${err.message}`, { status: 400 });
  }

  if(event.type === 'checkout.session.completed' || event.type === 'customer.subscription.created' || event.type === 'customer.subscription.updated'){
    const data: any = event.data.object;
    let email = data.customer_details?.email || data.customer_email;
    if(!email && data.customer){
      const cust = await stripe.customers.retrieve(data.customer as string);
      if(!('deleted' in cust)) email = cust.email || undefined;
    }
    if(email){
      await prisma.user.update({ where: { email }, data: { plan: 'PRO' } }).catch(()=>{});
    }
  }
  if(event.type === 'customer.subscription.deleted'){
    const data: any = event.data.object;
    const cust = await stripe.customers.retrieve(data.customer as string);
    if(!('deleted' in cust) && cust.email){
      await prisma.user.update({ where: { email: cust.email }, data: { plan: 'FREE' } }).catch(()=>{});
    }
  }
  return new Response('ok');
}
