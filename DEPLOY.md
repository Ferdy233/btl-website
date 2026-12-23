# Putting the website live on the VPS

The website runs on the same Hostinger VPS as the registration system (168.231.116.95), next to the other apps.
It uses **port 3100** (3000 is taken by the shop, 5100 by the registration system).

| Address | What it is |
| --- | --- |
| `bonwiretechlab.com`, `www.bonwiretechlab.com` | This website |
| `register.bonwiretechlab.com` | Registration form. Every **Enroll** button goes here |
| `admin.bonwiretechlab.com` | Admin. Website messages and newsletter sign-ups appear in the **Website** tab |

## 1. Point the domain at the VPS

In Hostinger, open **Domains → bonwiretechlab.com → DNS / Nameservers** and:

1. Delete the existing **A** record for `@` (it points to Hostinger's parking page) and any `CNAME` for `www`.
2. Add an **A** record: name `@`, points to `168.231.116.95`.
3. Add an **A** record: name `www`, points to `168.231.116.95`.

Leave the `register` and `admin` records as they are. Changes can take up to an hour to show.

## 2. Put the code on GitHub (on your computer)

Create a new **private** repository on GitHub called `btl-website` (no README). Then, in this folder:

```bash
git add -A
git commit -m "Website ready to go live"
git remote add origin https://github.com/Ferdy233/btl-website.git
git push -u origin main
```

## 3. Install it on the VPS

```bash
cd /var/www
git clone https://github.com/Ferdy233/btl-website.git
cd btl-website
npm ci
npm run build
pm2 start npm --name btl-website -- start -- -p 3100
pm2 save
curl -sI http://localhost:3100 | head -1     # should say 200 OK
```

## 4. Nginx and HTTPS

```bash
sudo nano /etc/nginx/sites-available/btl-website
```

Paste this, save (Ctrl+O, Enter) and close (Ctrl+X):

```nginx
server {
    listen 80;
    server_name bonwiretechlab.com www.bonwiretechlab.com;

    location / {
        proxy_pass http://127.0.0.1:3100;
        proxy_http_version 1.1;
        proxy_set_header Host $host;
        proxy_set_header X-Real-IP $remote_addr;
        proxy_set_header X-Forwarded-For $proxy_add_x_forwarded_for;
        proxy_set_header X-Forwarded-Proto $scheme;
    }
}
```

```bash
sudo ln -s /etc/nginx/sites-available/btl-website /etc/nginx/sites-enabled/
sudo nginx -t && sudo systemctl reload nginx
sudo certbot --nginx -d bonwiretechlab.com -d www.bonwiretechlab.com
```

Run certbot only after step 1 has taken effect (`ping bonwiretechlab.com` shows 168.231.116.95).

## 5. Check it

- https://bonwiretechlab.com opens the website.
- **Enroll Now** opens https://register.bonwiretechlab.com.
- Send a test message from the Contact page. It appears in the admin under **Website**, and an email arrives
  at `ENQUIRY_EMAIL` (or `ADMIN_EMAIL`) in the registration system's `.env`.

## Updating later

```bash
cd /var/www/btl-website && git pull && npm ci && npm run build && pm2 restart btl-website
```

## Settings (optional)

Set these before `npm run build` only if the addresses ever change, e.g. `NEXT_PUBLIC_REGISTER_URL=https://... npm run build`:

| Setting | Default |
| --- | --- |
| `NEXT_PUBLIC_REGISTER_URL` | `https://register.bonwiretechlab.com` (where **Enroll** goes) |
| `NEXT_PUBLIC_FORMS_API` | the same address (where the contact and newsletter forms send) |

The registration system accepts form posts only from `https://bonwiretechlab.com` and `https://www.bonwiretechlab.com`.
To allow another address, set `WEBSITE_URL` in the registration system's `.env` (comma-separated).
