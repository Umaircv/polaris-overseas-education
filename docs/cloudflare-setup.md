# Hosting on Cloudflare

The current live site stays up until step 5. Never put passwords or tokens in this repository.

## 1. Create the database

1. In the Cloudflare dashboard, open **Storage & databases > D1** and create a database named `polaris-qr`.
2. Open its **Console**, paste the contents of `drizzle/0000_mysterious_the_initiative.sql`, and run it once.
3. Copy the **Database ID** into `D1_DATABASE_ID` in `vite.config.ts`. The ID is not a secret.

## 2. Connect the repository

In **Workers & Pages**, create an application by importing this GitHub repository:

| Setting | Value |
|---|---|
| Project name | `polaris-overseas-education` (must match exactly) |
| Production branch | `main` |
| Build command | `npm run build` |
| Deploy command | `npx wrangler deploy` |

Every push to `main` then builds and publishes the site.

## 3. Set the dashboard password

In the Worker's **Settings > Variables and Secrets**, add a **Secret** named `SMART_QR_PASSWORD`
with a random password of at least 16 characters. `/smart-qr` stays locked until it is set.
Any username works when signing in.

## 4. Test the temporary address

Check the pages, submit a test enquiry at `/connect`, and confirm it appears at `/smart-qr`.

## 5. Move the domain

1. Add `polarisoverseasedu.com` to Cloudflare as a site.
2. Compare the imported DNS records with those in Hostinger. Email depends on these, all set to **DNS only**:

| Type | Name | Value |
|---|---|---|
| MX | `@` | `mx1.hostinger.com` (priority 5) |
| MX | `@` | `mx2.hostinger.com` (priority 10) |
| TXT | `@` | `v=spf1 include:_spf.mail.hostinger.com ~all` |
| TXT | `_dmarc` | `v=DMARC1; p=none` |
| CNAME | `hostingermail-a._domainkey` | `hostingermail-a.dkim.mail.hostinger.com` |
| CNAME | `hostingermail-b._domainkey` | `hostingermail-b.dkim.mail.hostinger.com` |
| CNAME | `hostingermail-c._domainkey` | `hostingermail-c.dkim.mail.hostinger.com` |
| CNAME | `autodiscover` | `autodiscover.mail.hostinger.com` |
| CNAME | `autoconfig` | `autoconfig.mail.hostinger.com` |

3. In Hostinger, replace the nameservers with the two Cloudflare gives you. Keep a copy of the old
   ones (`orbit.dns-parking.com`, `horizon.dns-parking.com`) so the change can be reversed.
4. Once the domain is active in Cloudflare, remove the old website records for `@` and `www`, then
   add `polarisoverseasedu.com` and `www.polarisoverseasedu.com` under the Worker's
   **Settings > Domains & Routes** as custom domains.
5. Check the website, then send and receive a test email.

Existing QR leads and scans are stored in ChatGPT Sites and are not moved by these steps.
