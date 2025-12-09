import NextAuth from "next-auth";
import { authOptions } from "./authOptions";

//initializing the nextauth handler and exporting GET/POST methods
const handler = NextAuth(authOptions);

export { handler as GET, handler as POST };