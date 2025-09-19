
import { NextRequest, NextResponse } from "next/server";
import { signIn } from "@/lib/auth";

export async function POST(req: NextRequest){
  const { email, password } = await req.json();
  try{
    await signIn('credentials', { redirect: false, email, password });
    return NextResponse.json({ ok: true });
  }catch(e){
    return NextResponse.json({ error: 'invalid' }, { status: 401 });
  }
}
