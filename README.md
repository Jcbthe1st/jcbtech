# jcbtech.co.uk

Source for www.jcbtech.co.uk. The live site is hosted on AWS. This repo is a copy of what is deployed.

## Layout

**JCBTech business site**
- `index.html`, `about.html`, `products.html`, `design.html`, `development.html`, `programming.html`, `commissioning.html`, `service.html`
- `assets/`: shared stylesheet (`styles.css`), scripts (`site.js`, `partials.js`, `motifs.js`), logo and favicons
- `images/`: photos used on the About page
- `demo/substation/`: live PLC Monitor substation demo (linked from Products)
- `winos-desktop.png`: screenshot used on the Development page

**IEC 61850 course**
- `IEC61850`: environment guide (start page)
- `riverside_sim.html`, `riverside_lab.html`, `kingsferry_lab.html`, `marden_lab.html`: simulator and labs
- `IEC61850_*.docx`: course documents linked from the guide

**Daybreak app**
- `steps`: the app page
- `manifest.json`, `sw.js`, `icon-*.png`: app manifest, offline service worker and icons

**Site files (must stay in the root)**
- `robots.txt`, `sitemap.xml`
- `BingSiteAuth.xml`, `ed627feeaa6b4acdb5d7411f2101e632.txt`: search-engine verification keys
- `favicon.png`

## Deploying to S3

`steps` and `IEC61850` have no file extension, so S3 won't know they are web pages. Upload them separately with an explicit content type, or browsers will download them instead of showing them. Add `--dryrun` to the first command to preview what will change.

```
aws s3 sync . s3://YOUR-BUCKET-NAME --delete --exclude ".git/*" --exclude ".gitignore" --exclude "README.md" --exclude "steps" --exclude "IEC61850"
aws s3 cp steps s3://YOUR-BUCKET-NAME/steps --content-type "text/html; charset=utf-8"
aws s3 cp IEC61850 s3://YOUR-BUCKET-NAME/IEC61850 --content-type "text/html; charset=utf-8"
```

## Syncing from S3

Run this in AWS CloudShell, from inside a clone of this repo:

```
aws s3 sync s3://YOUR-BUCKET-NAME . --delete --exclude ".git/*" --exclude ".gitignore" --exclude "README.md"
```
