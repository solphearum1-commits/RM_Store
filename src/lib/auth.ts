import { NextAuthOptions, getServerSession } from "next-auth";
import CredentialsProvider from "next-auth/providers/credentials";
import bcrypt from "bcryptjs";
import { prisma } from "@/lib/prisma";

// In-memory brute-force protection: max 5 failed attempts per 15 minutes per email
const MAX_ATTEMPTS = 5;
const LOCK_WINDOW_MS = 15 * 60 * 1000;
const failedAttempts = new Map<string, { count: number; resetAt: number }>();

export const authOptions: NextAuthOptions = {
  session: {
    strategy: "jwt",
  },
  pages: {
    signIn: "/login",
  },
  providers: [
    CredentialsProvider({
      name: "Credentials",
      credentials: {
        email: { label: "Email", type: "email" },
        password: { label: "Password", type: "password" },
      },
      async authorize(credentials) {
        if (!credentials?.email || !credentials?.password) {
          throw new Error("សូមបញ្ចូលអ៊ីមែល និងពាក្យសម្ងាត់");
        }

        const email = credentials.email.toLowerCase().trim();
        const now = Date.now();
        const record = failedAttempts.get(email);
        if (record && record.resetAt > now && record.count >= MAX_ATTEMPTS) {
          throw new Error(
            "បានព្យាយាមចូលខុសច្រើនដងពេក សូមរង់ចាំ ១៥ នាទីមុននឹងព្យាយាមម្តងទៀត"
          );
        }

        const user = await prisma.user.findUnique({
          where: { email },
        });

        if (!user) {
          const nextCount = record && record.resetAt > now ? record.count + 1 : 1;
          failedAttempts.set(email, { count: nextCount, resetAt: now + LOCK_WINDOW_MS });
          throw new Error("អ៊ីមែល ឬពាក្យសម្ងាត់មិនត្រឹមត្រូវ");
        }

        const isValid = await bcrypt.compare(credentials.password, user.password);
        if (!isValid) {
          const nextCount = record && record.resetAt > now ? record.count + 1 : 1;
          failedAttempts.set(email, { count: nextCount, resetAt: now + LOCK_WINDOW_MS });
          throw new Error("អ៊ីមែល ឬពាក្យសម្ងាត់មិនត្រឹមត្រូវ");
        }

        failedAttempts.delete(email);

        return {
          id: user.id,
          name: user.name,
          email: user.email,
          role: user.role,
          telegramUsername: user.telegramUsername,
        };
      },
    }),
  ],
  callbacks: {
    async jwt({ token, user }) {
      if (user) {
        token.id = user.id;
        token.role = user.role;
        token.telegramUsername = user.telegramUsername;
      }
      return token;
    },
    async session({ session, token }) {
      if (session.user) {
        session.user.id = token.id;
        session.user.role = token.role;
        session.user.telegramUsername = token.telegramUsername;
      }
      return session;
    },
  },
  secret: process.env.NEXTAUTH_SECRET,
};

export async function getAuthSession() {
  return getServerSession(authOptions);
}

export async function requireAdmin() {
  const session = await getAuthSession();
  if (!session || session.user.role !== "ADMIN") {
    return null;
  }
  return session;
}
