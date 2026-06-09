import OAuthClient from "intuit-oauth";
import fs from 'fs';
import path from 'path';
import { fileURLToPath } from 'url';
import dotenv from 'dotenv';

const __dirname = path.dirname(fileURLToPath(import.meta.url));

// Load current .env
dotenv.config({ path: path.join(__dirname, '.env') });

const client_id = process.env.QUICKBOOKS_CLIENT_ID;
const client_secret = process.env.QUICKBOOKS_CLIENT_SECRET;
const refresh_token = process.env.QUICKBOOKS_REFRESH_TOKEN;
const realm_id = process.env.QUICKBOOKS_REALM_ID;

console.log("Current tokens from .env:");
console.log("  Realm ID:", realm_id);
console.log("  Refresh Token:", refresh_token);

const oauthClient = new OAuthClient({
  clientId: client_id,
  clientSecret: client_secret,
  environment: "production",
  redirectUri: "https://work.niftyhq.ai/callback",
});

async function main() {
  try {
    console.log("\nAttempting to refresh token...");
    const authResponse = await oauthClient.refreshUsingToken(refresh_token);
    const token = authResponse.token;
    
    console.log("\n✓ Token refresh successful!");
    console.log("Response keys:", Object.keys(token));
    console.log("Access Token:", token.access_token ? "✓ received" : "✗ missing");
    console.log("Refresh Token:", token.refresh_token || "not rotated (same)");
    console.log("Realm ID:", token.realmId || realm_id);
    
    // Update .env file with new values
    const envPath = path.join(__dirname, ".env");
    let lines = fs.readFileSync(envPath, 'utf-8').split('\n');
    
    // Update existing lines or add new ones
    let updated = {
      QUICKBOOKS_REFRESH_TOKEN: token.refresh_token || refresh_token,
      QUICKBOOKS_REALM_ID: token.realmId || realm_id
    };
    
    lines = lines.map(line => {
      for (const [key, value] of Object.entries(updated)) {
        if (line.startsWith(key + '=')) {
          delete updated[key];
          return `${key}=${value}`;
        }
      }
      return line;
    });
    
    // Add any missing keys
    for (const [key, value] of Object.entries(updated)) {
      lines.push(`${key}=${value}`);
    }
    
    fs.writeFileSync(envPath, lines.join('\n'));
    console.log("\n✓ .env file updated with refreshed tokens");
    
  } catch (error) {
    console.error("\n✗ Token refresh failed!");
    console.error("Error:", error.message);
    if (error.response?.data) {
      console.error("Details:", error.response.data);
    }
    process.exit(1);
  }
}

main();
