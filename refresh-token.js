import OAuthClient from "intuit-oauth";
import fs from 'fs';
import path from 'path';
import { fileURLToPath } from 'url';

const __dirname = path.dirname(fileURLToPath(import.meta.url));

const client_id = "ABiypPJzvUDhFvF5cthuBgvaluejUOrb2dMolPINNFUQ4sWsuE";
const client_secret = "2tqloTQMYMTObQwQktj3mp44efUfXrKAyZ0cYJnf";
const refresh_token = "RT1-252-H0-1787211299tnrb0wv8q6hbmd177hi4";

const oauthClient = new OAuthClient({
  clientId: client_id,
  clientSecret: client_secret,
  environment: "production",
  redirectUri: "https://work.niftyhq.ai/callback",
});

async function main() {
  try {
    console.log("Attempting token refresh...");
    const authResponse = await oauthClient.refreshUsingToken(refresh_token);
    const token = authResponse.token;
    
    console.log("✓ Token refreshed successfully!");
    console.log("New access token:", token.access_token?.substring(0, 20) + "...");
    console.log("New refresh token:", token.refresh_token?.substring(0, 20) + "...");
    
    // Update .env file
    const envPath = path.join(__dirname, ".env");
    let envContent = fs.readFileSync(envPath, 'utf-8');
    
    // Update refresh token if it changed
    if (token.refresh_token && token.refresh_token !== refresh_token) {
      envContent = envContent.replace(
        /QUICKBOOKS_REFRESH_TOKEN=.*/,
        `QUICKBOOKS_REFRESH_TOKEN=${token.refresh_token}`
      );
      console.log("✓ Refresh token rotated and updated");
    }
    
    fs.writeFileSync(envPath, envContent);
    console.log("✓ .env file persisted");
    
  } catch (error) {
    console.error("✗ Token refresh failed:", error.message);
    process.exit(1);
  }
}

main();
