This is a [Next.js](https://nextjs.org) project bootstrapped with [`create-next-app`](https://nextjs.org/docs/app/api-reference/cli/create-next-app).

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

You can start editing the page by modifying `app/page.tsx`. The page auto-updates as you edit the file.

This project uses [`next/font`](https://nextjs.org/docs/app/building-your-application/optimizing/fonts) to automatically optimize and load [Geist](https://vercel.com/font), a new font family for Vercel.

## Learn More

To learn more about Next.js, take a look at the following resources:

- [Next.js Documentation](https://nextjs.org/docs) - learn about Next.js features and API.
- [Learn Next.js](https://nextjs.org/learn) - an interactive Next.js tutorial.

You can check out [the Next.js GitHub repository](https://github.com/vercel/next.js) - your feedback and contributions are welcome!

## Deploy on Vercel

The easiest way to deploy your Next.js app is to use the [Vercel Platform](https://vercel.com/new?utm_medium=default-template&filter=next.js&utm_source=create-next-app&utm_campaign=create-next-app-readme) from the creators of Next.js.

Check out our [Next.js deployment documentation](https://nextjs.org/docs/app/building-your-application/deploying) for more details.

## Theming (light/dark) with next-themes

Light and dark mode are enabled using [`next-themes`](https://github.com/pacocoursey/next-themes) with the `class` strategy.

- Provider: `src/components/theme-provider.tsx`
- Integration: wrapped in `src/app/layout.tsx` with `<ThemeProvider attribute="class" defaultTheme="system" enableSystem />`
- Toggle: `src/components/ThemeToggle.tsx` renders a small button to switch themes.

Tailwind v4 is used. A custom dark variant is defined in `globals.css`:

```
@custom-variant dark (&:is(.dark *));
```

Use `dark:` utilities where needed, for example: `className="bg-white/40 dark:bg-black/30"`.

### Try it locally

```bash
npm run dev
```

Open http://localhost:3000 and click the sun/moon button to toggle the theme. The preference persists and respects system theme.
