# Sovereign AI — Avinashraj Selvam Personal Brand Portfolio

Executive personal brand portfolio built with **Next.js (App Router)**, **React**, **TypeScript**, **Tailwind CSS**, **Three.js / React Three Fiber / Drei**, **Custom GLSL Shaders**, **GSAP + ScrollTrigger**, and **Framer Motion**.

## Local Development

```bash
npm install
npm run dev
```

## Production Static Export

```bash
npm run build
```

Static assets are exported to `./out` for seamless **GitHub Pages** deployment via `.github/workflows/deploy.yml`.

## Optional Contact Form Backend

By default on static GitHub Pages, the contact form validates inputs and opens a pre-filled email draft to `avinashselvam0707@gmail.com` (plus a one-click copy email button).

To connect an external form handler (such as Formspree or a serverless webhook) without exposing any API keys, set:

```bash
NEXT_PUBLIC_CONTACT_ENDPOINT=https://your-external-endpoint
```
