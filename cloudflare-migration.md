# Moving perfectpixelpro.com to Cloudflare

Verified live state on 16 Nov 2026:
- Nameservers still `ns1.dns-parking.com` / `ns2.dns-parking.com` (Hostinger). Nothing has switched yet.
- DNSSEC is **off** (no DS record at the parent), so Cloudflare's DNSSEC warning does not apply to you.

**Order matters.** Add every record in Cloudflare *first*, then change the nameservers at Hostinger.
If you switch nameservers before the records exist, the website and all email stop until you fix it.

---

## Step 1 — Check what Cloudflare already imported

Cloudflare → **DNS → Records**. During signup it usually copies most records automatically.
Compare what is there against the table below and add anything missing. Do not assume the import was complete; it routinely misses MX and TXT records.

## Step 2 — The records

`@` means the root domain. In Cloudflare, typing `@` or leaving it blank both work.

### Website

| Type | Name | Content | Proxy | TTL |
|---|---|---|---|---|
| CNAME | `@` | `perfectpixelpro.com.cdn.hstgr.net` | **DNS only** at first | Auto |
| CNAME | `www` | `www.perfectpixelpro.com.cdn.hstgr.net` | **DNS only** at first | Auto |
| A | `ftp` | `89.116.192.51` | **DNS only** always | Auto |

Hostinger used an `ALIAS` record at the root. Cloudflare has no ALIAS type: use a **CNAME** at `@` and Cloudflare flattens it automatically. Same result.

### Mail — every one of these must stay DNS only (grey cloud)

| Type | Name | Priority | Content |
|---|---|---|---|
| MX | `@` | 1 | `ASPMX.L.GOOGLE.COM` |
| MX | `@` | 1 | `SMTP.GOOGLE.COM` |
| MX | `@` | 5 | `ALT1.ASPMX.L.GOOGLE.COM` |
| MX | `@` | 5 | `ALT2.ASPMX.L.GOOGLE.COM` |
| MX | `@` | 5 | `mx1.hostinger.com` |
| MX | `@` | 10 | `ALT3.ASPMX.L.GOOGLE.COM` |
| MX | `@` | 10 | `ALT4.ASPMX.L.GOOGLE.COM` |
| MX | `@` | 10 | `mx2.hostinger.com` |

| Type | Name | Content |
|---|---|---|
| CNAME | `autodiscover` | `autodiscover.mail.hostinger.com` |
| CNAME | `autoconfig` | `autoconfig.mail.hostinger.com` |
| CNAME | `hostingermail-a._domainkey` | `hostingermail-a.dkim.mail.hostinger.com` |
| CNAME | `hostingermail-b._domainkey` | `hostingermail-b.dkim.mail.hostinger.com` |
| CNAME | `hostingermail-c._domainkey` | `hostingermail-c.dkim.mail.hostinger.com` |

### TXT

| Type | Name | Content |
|---|---|---|
| TXT | `@` | `v=spf1 include:_spf.mail.hostinger.com ~all` |
| TXT | `@` | `google-site-verification=28bXCxoMzqgrS-VbLYTsBzKyYIkPPcZQ9CH5WgRzNxc` |
| TXT | `@` | `google-site-verification=TQLE7FxiF9Sf2aHP25A_y1Mq6q7HznOnglm-UHQNdsE` |
| TXT | `_dmarc` | `v=DMARC1; p=none` |

Do not drop either google-site-verification record. One of them is what keeps Search Console verified.

## Step 3 — Set SSL before you switch

Cloudflare → **SSL/TLS → Overview → Full (strict)**.

This is the step people skip, and it is the one that breaks the site. The `.htaccess` forces HTTPS. If Cloudflare is set to **Flexible**, it talks to Hostinger over plain HTTP, `.htaccess` redirects to HTTPS, Cloudflare asks again, and the browser shows `ERR_TOO_MANY_REDIRECTS` on every page. Full (strict) avoids that entirely.

## Step 4 — Change the nameservers at Hostinger

hPanel → **Domains → perfectpixelpro.com → DNS / Nameservers → Change nameservers → Use custom nameservers**:

```
algin.ns.cloudflare.com
margaret.ns.cloudflare.com
```

Remove `ns1.dns-parking.com` and `ns2.dns-parking.com`. Save.

Usually live within 1–2 hours, occasionally up to 24. Cloudflare emails you when the domain is active.

## Step 5 — Check it worked

```bash
dig +short NS perfectpixelpro.com
dig +short MX perfectpixelpro.com
curl -I https://perfectpixelpro.com
```

Nameservers should read `.ns.cloudflare.com`, the MX list should match the table above, and the site should return `200`. Send yourself a test email in both directions before you call it done.

## Step 6 — Only then turn on the orange cloud

Once the site loads normally, switch `@` and `www` to **Proxied**. Check the site again straight away. If anything misbehaves, set them back to DNS only; it takes effect in seconds.

Leave every mail record DNS only permanently. Proxying `autodiscover`, `autoconfig` or the `_domainkey` records breaks mail delivery and DKIM signing.

---

## After you are live

**Purge the cache after every deploy.** Cloudflare → Caching → Configuration → Purge Everything. The `.htaccess` marks hashed assets `immutable` for a year, so a stale `index.html` at Cloudflare's edge can serve old JavaScript to visitors.

**You are now running two CDNs.** `@` and `www` point at Hostinger's CDN (`cdn.hstgr.net`), and proxying puts Cloudflare in front of it. It works, but it is a wasted hop and makes caching problems harder to diagnose. Pointing the records at the origin server instead is cleaner. Worth doing later, once the migration is settled.

---

## Three mail problems worth fixing separately

These exist today; the migration neither causes nor fixes them. Copy the records across as-is first, change them afterwards, so you only debug one thing at a time.

**1. Google and Hostinger MX records are both active.**
Google holds priorities 1 and 5, Hostinger holds 5 and 10. Mail normally reaches Google, but `mx1.hostinger.com` sits at priority 5 alongside Google's ALT1/ALT2, so a retry can land in a Hostinger mailbox nobody reads. Pick one provider and delete the other's MX records.

**2. SPF does not include Google.**
The record is `v=spf1 include:_spf.mail.hostinger.com ~all`, yet your inbound MX is Google Workspace. If staff send mail through Google, that mail fails SPF and is likelier to be filtered as spam. If Google is your sender, it should read:

```
v=spf1 include:_spf.google.com include:_spf.mail.hostinger.com ~all
```

Confirm who actually sends your mail before changing this. One SPF record only; never publish two.

**3. Duplicate Google MX styles.**
`SMTP.GOOGLE.COM` is Google's newer single-record setup. `ASPMX.L.GOOGLE.COM` plus the ALT1–ALT4 set is the older one. Running both is redundant. Google's current guidance is the single `SMTP.GOOGLE.COM` record at priority 1.

Point 2 is the one with real consequences, since it quietly affects deliverability of every email you send.
