
import { NextRequest, NextResponse } from "next/server";
import Stripe from "stripe";
import { auth } from "@/lib/auth";

export async function POST(req: NextRequest){
  const session = await auth();
  if(!session?.user?.email) return NextResponse.json({error:'auth'}, {status:401});
  const stripe = new Stripe(process.env.STRIPE_SECRET_KEY!);
  const price = process.env.STRIPE_PRICE_ID!;
  const checkout = await stripe.checkout.sessions.create({
    mode: 'subscription',
    success_url: `${process.env.NEXTAUTH_URL}/app`,
    cancel_url: `${process.env.NEXTAUTH_URL}/pricing`,
    line_items: [{ price, quantity: 1 }],
    customer_email: session.user.email
  });
  return NextResponse.json({ url: checkout.url });
}
