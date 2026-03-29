// import NextAuth from "next-auth";
// import CredentialsProvider from "next-auth/providers/credentials";
// import bcrypt from "bcryptjs";
// import connectDB from "@/lib/mongodb"; // your db connection
// import User from "@/lib/models/User"; // your user model

// export const authOptions = {
//   providers: [
//     CredentialsProvider({
//       name: "Credentials",
//       credentials: {
//         email: { label: "Email", type: "text" },
//         password: { label: "Password", type: "password" },
//       },
//       async authorize(credentials) {
//         await connectDB();

//         if (!credentials?.email || !credentials?.password) {
//           return null;
//         }

//         const normalizedEmail = credentials.email.toLowerCase().trim();
//         const user = await User.findOne({ email: normalizedEmail });
//         if (!user) return null;

//         const isMatch = await bcrypt.compare(
//           credentials.password,
//           user.password
//         );

//         if (!isMatch) return null;

//         return {
//           id: user._id.toString(),
//           email: user.email,
//           role: user.role,
//           name: user.name,
//           username: user.username,
//         };
//       },
//     }),
//   ],

//   session: {
//     strategy: "jwt",
//   },

//   callbacks: {
//     async jwt({ token, user }) {
//       if (user) {
//         token.role = user.role;
//         token.id = user.id;
//         token.username = user.username;
//       }
//       return token;
//     },

//     async session({ session, token }) {
//       session.user.id = token.id;
//       session.user.role = token.role;
//       session.user.username = token.username;
//       return session;
//     },
//   },

//   secret: process.env.NEXTAUTH_SECRET,
// };

// const handler = NextAuth(authOptions);
// export { handler as GET, handler as POST };





import NextAuth from "next-auth";
import CredentialsProvider from "next-auth/providers/credentials";
import bcrypt from "bcryptjs";
import connectDB from "@/lib/mongodb";
import User from "@/lib/models/User";
import Employee from "@/lib/models/Employee";

export const authOptions = {
  providers: [
    CredentialsProvider({
      name: "Credentials",
      credentials: {
        email: { label: "Email", type: "text" },
        password: { label: "Password", type: "password" },
        roleType: { label: "Role Type", type: "text" }, // "User" or "Employee"
      },
      async authorize(credentials) {
        await connectDB();

        if (!credentials?.email || !credentials?.password || !credentials?.roleType) {
          return null;
        }

        const normalizedEmail = credentials.email.toLowerCase().trim();

        // Choose model based on roleType
        let userRecord;
        if (credentials.roleType === "User") {
          userRecord = await User.findOne({ email: normalizedEmail });
        } else if (credentials.roleType === "Employee") {
          userRecord = await Employee.findOne({ email: normalizedEmail });
        } else {
          return null; // invalid roleType
        }

        if (!userRecord) return null;

        const isMatch = await bcrypt.compare(credentials.password, userRecord.password);
        if (!isMatch) return null;

        return {
          id: userRecord._id.toString(),
          email: userRecord.email,
          role: userRecord.role,
          name: userRecord.name,
          username: userRecord.username,
          roleType: credentials.roleType,
        };
      },
    }),
  ],

  session: {
    strategy: "jwt",
  },

  callbacks: {
    async jwt({ token, user }) {
      if (user) {
        token.role = user.role;
        token.id = user.id;
        token.username = user.username;
        token.roleType = user.roleType;
      }
      return token;
    },

    async session({ session, token }) {
      session.user.id = token.id;
      session.user.role = token.role;
      session.user.username = token.username;
      session.user.roleType = token.roleType;
      return session;
    },
  },

  secret: process.env.NEXTAUTH_SECRET,
};

const handler = NextAuth(authOptions);
export { handler as GET, handler as POST };
