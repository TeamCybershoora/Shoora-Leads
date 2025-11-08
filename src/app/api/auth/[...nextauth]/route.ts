import NextAuth, { NextAuthOptions, Session, User as NextAuthUser } from "next-auth";
import GoogleProvider from "next-auth/providers/google";
import User, { IUser } from "@/models/User";
import dbConnect from "@/lib/db";

declare module "next-auth" {
  interface Session {
    user: {
      id: string;
      name?: string | null;
      email?: string | null;
      image?: string | null;
      role: string;
      status: string;
    };
  }

  interface User extends NextAuthUser {
    id: string;
    role: string;
    status: string;
  }

  interface JWT {
    role?: string;
  }
}

const authOptions: NextAuthOptions = {
  providers: [
    GoogleProvider({
      clientId: process.env.GOOGLE_CLIENT_ID!,
      clientSecret: process.env.GOOGLE_CLIENT_SECRET!,
    }),
  ],

  callbacks: {
    async signIn({ user, account }) {
      try {
        await dbConnect();

        let existingUser = await User.findOne({ email: user.email });

        if (!existingUser) {
          existingUser = new User<IUser>({
            name: user.name ?? "Unknown",
            email: user.email ?? undefined,
            googleId: account?.providerAccountId,
            avatar: user.image ?? undefined,
            isVerified: true,
            role: "user", // 👈 default role
            status: "active",
            lastLogin: new Date(),
          });
          await existingUser.save();
        } else {
          existingUser.lastLogin = new Date();
          await existingUser.save();
        }

        return true;
      } catch (error) {
        console.error("Error in signIn callback:", error);
        return false;
      }
    },

    async jwt({ token, user }) {
      if (user?.email) {
        await dbConnect();
        const dbUser = await User.findOne({ email: user.email });
        if (dbUser) {
          token.role = dbUser.role; // 👈 save role in token
        }
      }
      return token;
    },

    async session({ session, token }): Promise<Session> {
      if (session.user) {
        session.user.id = token.sub!;
        session.user.role = token.role as string;
      }
      return session;
    },

    async redirect({ baseUrl, url }) {
      // role ke hisaab se redirect
      if (url === baseUrl || url === `${baseUrl}/`) {
        // 👇 role-based routes
        if ((url as any).role === "admin") return `${baseUrl}/frontend/admin`;
        if ((url as any).role === "superadmin") return `${baseUrl}/frontend/superadmin`;
        return `${baseUrl}/frontend/user`;
      }
      return url;
    },
  },

  pages: {
    signIn: "/login",
  },

  secret: process.env.NEXTAUTH_SECRET,
};

const handler = NextAuth(authOptions);

export { handler as GET, handler as POST, authOptions };
