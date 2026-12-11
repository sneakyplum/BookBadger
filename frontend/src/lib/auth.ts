import { betterAuth } from "better-auth";
import { prismaAdapter } from "better-auth/adapters/prisma";
import { prisma } from "@/lib/prisma"; // your prisma client instance
import { genericOAuth } from "better-auth/plugins"

export const auth = betterAuth({
    database: prismaAdapter(prisma, {
        provider: "postgresql", // or "mysql", "sqlite", ...etc
    }),
    plugins: [
        genericOAuth({ 
            config: [ 
                { 
                    providerId: "quickbooks", 
                    clientId: process.env.QUICKBOOKS_CLIENT_ID!, 
                    clientSecret: process.env.QUICKBOOKS_CLIENT_SECRET!, 
                    authorizationUrl: "https://appcenter.intuit.com/connect/oauth2",
                    redirectURI: "http://localhost:3000/api/auth/callback/quickbooks",
                    tokenUrl: "https://oauth.platform.intuit.com/oauth2/v1/tokens/bearer",
                    scopes: ["openid", "profile", "email"],

// getUserInfo: async (tokens) => {
//   const response = await fetch(
//     "https://sandbox-accounts.platform.intuit.com/v1/openid_connect/userinfo", // or accounts.platform.intuit.com for prod
//     {
//       headers: {
//         Authorization: `Bearer ${tokens.accessToken}`,
//         Accept: "application/json",
//       },
//     }
//   );

//   const rawText = await response.text();
//   console.log("Intuit userinfo status:", response.status, "body:", rawText);

//   if (!response.ok) {
//     return null;
//   }

//   const profile = JSON.parse(rawText);

//   return {
//     id: profile.sub,
//     email: profile.email,
//     name:
//       [profile.givenName, profile.familyName].filter(Boolean).join(" ") ||
//       profile.email,
//     emailVerified: Boolean(profile.emailVerified),
//   };
// },        

      getUserInfo: async (token) => {
        // Custom implementation to get user info
        const response = await fetch("https://sandbox-accounts.platform.intuit.com/v1/openid_connect/userinfo", {
          headers: {
            Authorization: `Bearer ${token.accessToken}`,
            Accept: "application/json",
          },
        });
        const profile = await response.json();
        return {
            id: profile.sub,
            name: profile.givenName + " " + profile.familyName,
            email: profile.email,
            emailVerified: Boolean(profile.emailVerified),
        };
      },
                    // ... other config options
                }, 
                // Add more providers as needed
            ] 
        }) 
    ]
});