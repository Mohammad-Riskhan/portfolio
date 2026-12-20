# Deployment

`npm run build` writes the site to `dist/`. Every push to `main` runs the checks in `.github/workflows/ci.yml`. If they pass, the build is uploaded over SFTP. Files are never deleted from the server, and the upload stops if the target folder has no `index.html`.

The upload needs these repository secrets: `DEPLOY_HOST`, `DEPLOY_PORT`, `DEPLOY_USER`, `DEPLOY_PATH`, `DEPLOY_SSH_KEY` and `DEPLOY_KNOWN_HOSTS`.

## Deploying by hand

1. Run `npm run check`.
2. Keep a copy of the files that are live now. They match the Git tag `pre-redesign-snapshot`, which exists only in the local repository because it contains old CVs.
3. Upload the contents of `dist/`, then clear the Cloudflare cache.

## Server settings

On 19 December 2026 the live host answered every unknown URL with the home page and status 200, including `/robots.txt`. The site works that way, but real 404 responses are better for search engines. For nginx:

```nginx
location / {
    try_files $uri $uri/ =404;
}
error_page 404 /404.html;

location /assets/ {
    add_header Cache-Control "public, max-age=31536000, immutable" always;
    add_header X-Content-Type-Options "nosniff" always;
}

add_header Content-Security-Policy "default-src 'self'; img-src 'self' data:; object-src 'none'; base-uri 'self'; form-action 'self'; frame-ancestors 'none'" always;
add_header X-Content-Type-Options "nosniff" always;
add_header Referrer-Policy "strict-origin-when-cross-origin" always;
add_header Permissions-Policy "camera=(), microphone=(), geolocation=()" always;
add_header Strict-Transport-Security "max-age=31536000" always;
```

These settings are recommendations and have not been applied. If Cloudflare Web Analytics is enabled, allow its script in the policy.

## Roll back

```sh
git switch --detach pre-redesign-snapshot
npm ci
npm run build
```

Upload `dist/` again. The snapshot still contains the old CV, which shows two referees' contact details. Replace `public/Riskhan_CV.pdf` before publishing it.
