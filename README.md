# College ERP Frontend

React + Vite + Tailwind prototype for a college ERP. Sensitive features require server-side support.

## Setup

1. Copy repo
2. `npm install`
3. Create `.env` from `.env.example`
4. `npm run dev`

## Deploy
- **Vercel**: push to GitHub, import project, set environment variables found in `.env`
- **Netlify**: same process; set build command `npm run build` and publish dir `dist`

## OAuth
- Use backend to handle OAuth/OIDC or SAML and issue your own JWT to clients.
- If using Google workspace r