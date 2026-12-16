import { NextAuthOptions } from 'next-auth';
import GoogleProvider from 'next-auth/providers/google';
import { connectNoSQL } from '@/lib/mongodb';
import { AdminRecipientModel } from '@/models/StockItem';

const DEV_EMAIL = 'panumassuthi@gmail.com';
const MAX_ALLOWED_EMAILS = 4;

export function getAllowedEmails(): string[] {
  const raw = process.env.OWNER_GOOGLE_EMAIL || '';
  const extra = raw
    .split(',')
    .map((e) => e.trim().toLowerCase())
    .filter((e) => Boolean(e) && e !== DEV_EMAIL);
  return [DEV_EMAIL, ...extra].slice(0, MAX_ALLOWED_EMAILS);
}

export function isOwnerEmail(email?: string | null): boolean {
  if (!email) return false;
  return getAllowedEmails().includes(email.toLowerCase());
}

export const authOptions: NextAuthOptions = {
  providers: [
    GoogleProvider({
      clientId: process.env.GOOGLE_CLIENT_ID || '',
      clientSecret: process.env.GOOGLE_CLIENT_SECRET || '',
      authorization: {
        params: {
          prompt: 'select_account'
        }
      }
    })
  ],
  secret: process.env.NEXTAUTH_SECRET,
  callbacks: {
    async signIn({ user }) {
      if (!isOwnerEmail(user?.email)) {
        return false;
      }
      try {
        await connectNoSQL();
        await AdminRecipientModel.findOneAndUpdate(
          { email: user.email!.toLowerCase() },
          {
            $set: {
              email: user.email!.toLowerCase(),
              name: user.name || 'ผู้ดูแลสต็อก',
              lastLoginAt: new Date()
            }
          },
          { upsert: true, new: true }
        );
      } catch (err) {
        console.error('Failed to save Admin Google email to DB:', err);
      }
      return true;
    },
    async session({ session }) {
      return session;
    }
  }
};
