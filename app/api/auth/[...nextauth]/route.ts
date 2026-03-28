import NextAuth from "next-auth";
import CredentialsProvider from "next-auth/providers/credentials";
import connectDB from "@/lib/db";
import User from "@/models/User";
import bcrypt from "bcryptjs";

const handler = NextAuth({
  session: {
    strategy: "jwt", // Use JSON Web Tokens for session management
  },
  providers: [
    CredentialsProvider({
      name: "Credentials",
      credentials: {
        email: { label: "Email", type: "email" },
        password: { label: "Password", type: "password" }
      },
      async authorize(credentials) {
        // 1. Connect to your MongoDB
        await connectDB();

        // 2. Find the user by email
        // We use .select("+password") because we hid it in the Schema earlier
        const user = await User.findOne({ email: credentials?.email }).select("+password");

        if (!user) {
          throw new Error("No user found with this email"); //
        }
        if (user.isVerified != true) {
          throw new Error("User not verified");
        }

        // 3. Compare the entered password with the hashed one in DB
        const isPasswordCorrect = await bcrypt.compare(
          credentials!.password,
          user.password
        );

        if (!isPasswordCorrect) {
          throw new Error("Invalid password"); //
        }

        // 4. Return user info (this gets saved in the JWT)
        return {
          id: user._id.toString(),
          name: user.fullName,
          email: user.email,
        };
      },
    }),
  ],
  pages: {
    signIn: "/login", // Points NextAuth to your custom Shadcn login page
  },
  secret: process.env.NEXTAUTH_SECRET, // Required for security
  callbacks: {
    async jwt({ token, user }) {
      if (user) {
        token.id = user.id; // Pass the ID from the authorize function to the token
      }
      return token;
    },
    async session({ session, token }) {
      if (session.user) {
        // @ts-ignore
        session.user.id = token.id; 
      }
      return session;
    },
  },
}
);

export { handler as GET, handler as POST };