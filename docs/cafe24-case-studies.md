# Case Studies publication on Cafe24

The admin setting **Case Studies Pages** uses the existing `visibility.showNavPortfolio` switch. It controls the public Case Studies listing, detail pages, navigation and sitemap in the next `npm run build`. **Case Studies (Home Section)** separately controls the homepage teaser while the section is published.

The site is a static export. Saving the switch does not instantly remove files from Cafe24. When publishing a hidden build, back up and remove stale Case Studies HTML and navigation payloads from the hosting document root, including `case-studies.html`, `case-studies.txt` and the generated entries under `case-studies/`. Do not delete unrelated server files. An upload-only overlay does not remove those old entries. Verify the public listing, detail URLs and direct static filenames return HTTP 404 on both hostnames, and check that the live sitemap no longer lists them. When publishing a visible build, its export includes the section and the sitemap entries again.

The build will fail if it cannot read the publication flag or if its route checks fail. Publish only a successful, verified output. This is a website publication switch, not a way to protect confidential CMS records or previously public assets.
