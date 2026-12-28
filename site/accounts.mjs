// Whether the site's own words describe mentor accounts and receipts (docs/MENTOR-CHECKS.md section 19). They follow the
// mentor app's switch: until site/portal.json says publish, production keeps today's words, which are true today, and a
// preview shows the drafted ones. Apache-2.0.
import fs from 'node:fs';

export const ACCOUNTS = process.env.VERCEL_ENV !== 'production' || JSON.parse(fs.readFileSync(new URL('./portal.json', import.meta.url), 'utf8')).publish === true;
export const words = (withAccounts, today) => (ACCOUNTS ? withAccounts : today);
export const RECEIPT = 'the mentor\'s account, the day and a fingerprint, which is a code that nobody can turn back into the check';
