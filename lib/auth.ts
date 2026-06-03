import { NextAuthOptions } from "next-auth";
import CredentialsProvider from "next-auth/providers/credentials";
import { z } from "zod";

import { getPrisma } from "@/lib/prisma";
import { verifyPassword } from "@/lib/password";

const credentialsSchema = z.object({
  email: z.string().trim().email(),
  password: z.string().min(1),
});

export const authOptions: NextAuthOptions = {
  callbacks: {
    jwt({ token, user }) {
      if (user) {
        token.role = "ADMIN";
      }

      return token;
    },
    session({ session, token }) {
      if (session.user) {
        Object.assign(session.user, {
          id: token.sub,
          role: token.role,
        });
      }

      return session;
    },
  },
  pages: {
    signIn: "/login",
  },
  providers: [
    CredentialsProvider({
      credentials: {
        email: { label: "Email", type: "email" },
        password: { label: "Password", type: "password" },
      },
      name: "Admin Credentials",
      async authorize(credentials) {
        const parsedCredentials = credentialsSchema.safeParse(credentials);

        if (!parsedCredentials.success) {
          return null;
        }

        const prisma = getPrisma();
        const user = await prisma.user.findUnique({
          where: {
            email: parsedCredentials.data.email,
          },
        });

        if (!user?.password) {
          return null;
        }

        const passwordIsValid = await verifyPassword(
          parsedCredentials.data.password,
          user.password,
        );

        if (!passwordIsValid) {
          return null;
        }

        return {
          email: user.email,
          id: user.id,
          image: user.image,
          name: user.name ?? "ShaturneDev Admin",
        };
      },
    }),
  ],
  session: {
    strategy: "jwt",
  },
};
