
import { NextRequest, NextResponse } from "next/server";
import { auth } from "@/lib/auth";
import { prisma } from "@/lib/prisma";

export async function POST(req: NextRequest){
  const session = await auth();
  if(!session?.user?.email) return NextResponse.json({error:'auth'}, {status:401});
  const body = await req.json();
  const owner = await prisma.user.findUnique({ where: { email: session.user.email } });
  if(!owner) return NextResponse.json({error:'auth'}, {status:401});
  const d = await prisma.dpp.create({ data: { ownerId: owner.id, name: body.name || 'Sans titre', photoB64: body.photoB64||null, sku: body.sku||null, brand: body.brand||null, composition: body.composition||null, origin: body.origin||null, certs: body.certs||null, care: body.care||null, warranty: body.warranty||null, takeback: body.takeback||null } });
  return NextResponse.json({ id: d.id });
}
