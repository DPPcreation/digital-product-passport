
import NextAuth from "next-auth";
import Credentials from "next-auth/providers/credentials";
import { z } from "zod";
import { prisma } from "@/lib/prisma";
import bcrypt from "bcryptjs";

export const { handlers, signIn, signOut, auth } = NextAuth({
  session: { strategy: "database" },
  providers: [
    Credentials({
      name: "credentials",
      credentials: { email: {}, password: {} },
      async authorize(c) {
        const parsed = z.object({ email: z.string().email(), password: z.string().min(6) }).safeParse(c);
        if (!parsed.success) return null;
        const { email, password } = parsed.data;
        const user = await prisma.user.findUnique({ where: { email } });
        if (!user) return null;
        const ok = await bcrypt.compare(password, user.password);
        if (!ok) return null;
        return { id: user.id, email: user.email, name: user.name || null };
      }
    })
  ],
  callbacks: {
    async session({ session, user }) {
      if (session?.user?.email) {
        const u = await prisma.user.findUnique({ where: { email: session.user.email } });
        (session as any).plan = u?.plan || "FREE";
        (session as any).id = u?.id;
      }
      return session;
    }
  },
});
