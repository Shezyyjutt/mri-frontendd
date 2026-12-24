# Cloud-Based MRI Image Enhancement (Frontend)

Modern, responsive React + Tailwind frontend for the Final Year Project:
**"Cloud-Based MRI Image Enhancement System Using Deep Learning."**

## What’s included

- Landing/Hero with CTA
- Features section (cards)
- MRI upload (drag & drop + preview)
- Enhance action (demo client-side enhancement) + states
- Results section (side-by-side original/enhanced) + download
- About section + premium footer
- Responsive layout + subtle animations (Framer Motion)

## Run locally

From the `frontend` folder:

```bash
npm install
npm run dev
```

Build for production:

```bash
npm run build
```

Lint:

```bash
npm run lint
```

## Connect to your backend (next step)

The **Enhance** button currently runs a lightweight client-side enhancement for demo.
To integrate your deep learning backend:

- Replace the `enhance()` function in `src/App.tsx` to `POST` the uploaded file to your API
- Set `enhancedSrc` to the returned image URL/base64
