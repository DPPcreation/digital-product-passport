
import { NextRequest, NextResponse } from "next/server";
import { prisma } from "@/lib/prisma";
import bcrypt from "bcryptjs";

export async function POST(req: NextRequest){
  const { email, password, name } = await req.json();
  if(!email || !password) return NextResponse.json({error:'bad'}, {status:400});
  const existing = await prisma.user.findUnique({ where: { email } });
  if(existing) return NextResponse.json({error:'exists'}, {status:400});
  const hash = await bcrypt.hash(password, 10);
  const u = await prisma.user.create({ data: { email, password: hash, name } });
  return NextResponse.json({ id: u.id });
}
