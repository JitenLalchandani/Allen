# Next.js

This is a [Next.js](https://nextjs.org) project bootstrapped with [`create-next-app`](https://nextjs.org/docs/app/api-reference/cli/create-next-app).

## Code organization

- `frontend/app/` contains Next.js route entrypoints, layouts, styles, API Route Handlers, and the favicon.
- `frontend/components/` and `frontend/views/` contain presentation components and page-level UI. `views/` is intentionally not named `pages/`, which Next.js reserves for the Pages Router. Frontend code must not import backend modules.
- `frontend/public/` contains static assets.
- `backend/` is reserved for server-side services, repositories, and domain types. Keep business rules out of route handlers and client components. There is no backend business logic or data access in the project yet.
- Root configuration and package files run and configure the frontend app; application source remains inside `frontend/` or `backend/`.

## Getting Started

First, run the development server:

```bash
npm run dev
# or
yarn dev
# or
pnpm dev
# or
bun dev
```

Open [http://localhost:3000](http://localhost:3000) with your browser to see the result.

Add or edit route entrypoints under `frontend/app/`; place reusable presentation in `frontend/components/` and `frontend/views/`. Implement future server-side logic in `backend/` and expose it through Route Handlers under `frontend/app/api/`.

This project uses [`next/font`](https://nextjs.org/docs/app/building-your-application/optimizing/fonts) to automatically optimize and load [Geist](https://vercel.com/font), a new font family for Vercel.

## Learn More

To learn more about Next.js, take a look at the following resources:

- [Next.js Documentation](https://nextjs.org/docs) - learn about Next.js features and API.
- [Learn Next.js](https://nextjs.org/learn) - an interactive Next.js tutorial.

You can check out [the Next.js GitHub repository](https://github.com/vercel/next.js) - your feedback and contributions are welcome!

## Deploy on Vercel

The easiest way to deploy your Next.js app is to use the [Vercel Platform](https://vercel.com/new?utm_medium=default-template&filter=next.js&utm_source=create-next-app&utm_campaign=create-next-app-readme) from the creators of Next.js.

Check out our [Next.js deployment documentation](https://nextjs.org/docs/app/building-your-application/deploying) for more details.
