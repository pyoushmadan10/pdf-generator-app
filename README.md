
# PDF Generator App

Generate and preview user details as a PDF using Next.js, React, and shadcn. This app allows users to fill out a form, preview their details, and download a PDF file of the entered information.

## Features

- Modern UI built with Next.js App Router, shadcn and TypeScript.
- Form validation using Zod
- PDF generation and download using `@react-pdf/renderer`
- Live preview of user details before PDF download
- Responsive and accessible design

## Folder Structure

```
pdf-generator-app/
├── app/
│   ├── favicon.ico
│   ├── globals.css
│   ├── layout.tsx
│   ├── page.tsx
│   └── preview/
│       └── page.tsx
├── components/
│   ├── PdfDocument.tsx
│   └── ui/
│       ├── button.tsx
│       ├── form.tsx
│       ├── input.tsx
│       ├── label.tsx
│       └── textarea.tsx
├── lib/
│   ├── store.ts
│   ├── types.ts
│   └── utils.ts
├── public/
│   ├── file.svg
│   ├── globe.svg
│   ├── next.svg
│   ├── vercel.svg
│   └── window.svg
├── components.json
├── eslint.config.mjs
├── next-env.d.ts
├── next.config.ts
├── package.json
├── postcss.config.mjs
├── README.md
├── tsconfig.json
```

## Tech Stack

- [Next.js](https://nextjs.org/) (App Router)
- [React](https://react.dev/)
- [shadcn](https://ui.shadcn.com/) (UI components)
- [Zod](https://zod.dev/) (form validation)
- [@react-pdf/renderer](https://react-pdf.org/) (PDF generation)
- [Lucide React](https://lucide.dev/) (icons)

## Getting Started

### 1. Install dependencies

```bash
npm install
# or
yarn install
# or
pnpm install
# or
bun install
```

### 2. Run the development server

```bash
npm run dev
# or
yarn dev
# or
pnpm dev
# or
bun dev
```

Open [http://localhost:3000](http://localhost:3000) in your browser.

### 3. Usage

1. Fill out the form on the home page (`/`).
2. Click **View PDF** to preview your details.
3. On the preview page, click **Download PDF** to save your details as a PDF file.

### 4. Customization

- Edit form fields in `app/page.tsx` and validation in `lib/types.ts`.
- Update PDF layout in `components/PdfDocument.tsx` or directly in the preview/download logic.
- Change UI styles in `globals.css` and shadcn component files.

## Validation

- All required fields are validated using Zod.
- Email format is strictly enforced.
- Error messages are shown for missing or invalid fields.

## Deployment

Deploy easily on [Vercel](https://vercel.com/) or any platform supporting Next.js.

## License

This project is MIT licensed.
