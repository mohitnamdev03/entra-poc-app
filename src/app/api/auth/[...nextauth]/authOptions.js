import AzureADProvider from "next-auth/providers/azure-ad";

//configure keys from .env
export const authOptions = {
  providers: [
    AzureADProvider({
      clientId: process.env.AZURE_AD_CLIENT_ID,
      clientSecret: process.env.AZURE_AD_CLIENT_SECRET,
      tenantId: process.env.AZURE_AD_TENANT_ID,
      //Request specific permissions
      authorization: { 
        params: { 
          scope: "openid profile email User.Read" 
        } 
      },
    }),
  ],
  callbacks: {
    //on login, it gets the access token and save it to internal token
    async jwt({ token, account }) {
      if (account) {
        token.accessToken = account.access_token;
      }
      return token;
    },
    //on session check, it passes token to client and server
    async session({ session, token }) {
      session.accessToken = token.accessToken;
      return session;
    },
  },
};