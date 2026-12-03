# Kofi Archer Portfolio

A personal portfolio site for IT & cloud operations support work — technical
troubleshooting, Linux infrastructure, Docker-based monitoring, and practical
data analysis.

## Stack

- Static HTML, CSS, and vanilla JavaScript — no framework, no build step
- Custom CSS with CSS variables for light/dark theming (`styles/style.css`)
- Shared nav/footer and theme handling injected via `scripts/nav.js`
- Projects rendered dynamically from `projects.json` (`scripts/projects.js`)
- Scroll-in animations via IntersectionObserver (`scripts/animations.js`)
- Environment-aware paths (local vs. `/portfolio` subdirectory) via `config.js`

## Local Development

Run a static server from the repo root:

```sh
python3 -m http.server 8000
```

Visit [http://localhost:8000](http://localhost:8000). `config.js` detects
`localhost` / ports 8000 and 8080 as local and serves root-relative paths.

## Deployment

- **Automated:** pushing to `main` triggers `.github/workflows/deploy.yml`,
  which uploads to the Oracle Cloud host and reloads Nginx.
- **Manual:** `./deploy.sh` rsyncs the repo to the server (SELinux-safe).
- **Cloud setup:** see `migration.md`.
- **Custom domain:** see `DOMAIN_SETUP.md`.

Live at [kofiarcher.com/portfolio](https://kofiarcher.com/portfolio).

## Customization

- Replace `assets/profile-photo.jpg` with your own photo.
- Edit projects in `projects.json`.
- Update the contact form recipient in `contact.html` (FormSubmit endpoint).

## File Structure

```
index.html  about.html  projects.html  contact.html
projects.json
config.js
scripts/    nav.js  projects.js  animations.js
styles/     style.css
assets/
```

## License

MIT License

---

*Built and maintained by Kofi Archer*
