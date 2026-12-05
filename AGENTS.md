<!-- BEGIN:nextjs-agent-rules -->
# This is NOT the the Next.js you know

This version has breaking changes — APIs, conventions, and file structure may all differ from your training data. Read the relevant guide in `node_modules/next/dist/docs/` before writing any code. Heed deprecation notices.
<!-- END:nextjs-agent-rules -->

## Project

Professional landing page promoting an AI training/education program.

- Stack: Next.js 16.5 · React 19 · TypeScript · Tailwind CSS 4 (App Router)
- Run locally: `npm run dev` (Turbopack) · build: `npm run build`

## Repository

- GitHub: `jdavel0305/nextjs-gh-aws`
- Push to that remote before triggering any deployment workflow.

## Deployment

Build runs on GitHub Actions (CI). The resulting artifact is deployed to the VPS via SSH.

| Setting | Value |
|---|---|
| VPS host | `189.24.26.65` |
| SSH user | `root` |
| Domain | `martinezdavel.cloud` |
| Reverse proxy | Traefik (must route to this app) |

### GitHub Actions workflow

- Trigger: push to `main`
- Steps: install → `next build` → SCP/rsync dist to VPS → restart systemd service

### VPS systemd service

- Runs `next start` (or `node server.js`) on a fixed port (e.g. `3000`)
- Service name: `nextjs-gh-aws` (or similar)
- Traefik picks it up via its dynamic config pointing at `localhost:3000`
- Must be enabled (`systemctl enable`) so it survives reboots