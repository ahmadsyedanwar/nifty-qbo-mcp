import QuickBooks from 'node-quickbooks';
import dotenv from 'dotenv';

dotenv.config();

const qbo = new QuickBooks(
  process.env.QUICKBOOKS_CLIENT_ID,
  process.env.QUICKBOOKS_CLIENT_SECRET,
  process.env.QUICKBOOKS_ACCESS_TOKEN || '',
  false, // no token secret for OAuth 2.0
  process.env.QUICKBOOKS_REALM_ID,
  false, // no debug
  true,  // use oauth2
  null,  // redirect URI
  process.env.QUICKBOOKS_REFRESH_TOKEN
);

qbo.findItems({}, (err, items) => {
  if (err) {
    console.error('Error:', err);
    process.exit(1);
  }
  console.log(JSON.stringify(items, null, 2));
});
