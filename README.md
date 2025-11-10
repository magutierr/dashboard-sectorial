# Dashboard Sectorial Landing Page

This is a React-based landing page for Foresight's "Dashboard Sectorial" product. It is built using standard React patterns suitable for modern SPAs and styled with Tailwind CSS.

## Features

- **Responsive Design**: Mobile-first approach using Tailwind CSS.
- **Interactive Elements**: Sector comparison chart preview using `recharts`.
- **Lead Capture**: Functional contact form with client-side validation and simulated submission states.
- **SEO Optimized**: Uses `react-helmet-async` for managing document head tags.
- **Accessible**: Uses semantic HTML and ARIA attributes where necessary.

## Prerequisites

- Node.js (v18+ recommended)
- npm or yarn

## Getting Started

1.  **Install dependencies:**
    ```bash
    npm install
    # or
    yarn install
    ```
    *(Note: If you are running this in a pure environment without a pre-configured `package.json`, you will need `react`, `react-dom`, `react-helmet-async`, `lucide-react`, `recharts`, and a build tool like Vite).*

2.  **Run locally:**
    ```bash
    npm run dev
    ```
    Open [http://localhost:3000](http://localhost:3000) (or whatever port your bundler uses) to view it in the browser.

## Building for Production

To create a production build:

```bash
npm run build
```

This will generate optimized static files in the `dist` (or `build`) directory, ready for deployment.

## Deployment (Vercel)

This project is ready for Vercel.

1.  Push your code to a Git repository (GitHub, GitLab, Bitbucket).
2.  Import the project into Vercel.
3.  Vercel should automatically detect the framework (e.g., Vite or Create React App depending on your setup).
    *   If using Vite, standard presets usually work: Build Command: `vite build`, Output Directory: `dist`.
4.  Deploy.

## Environment Variables & Analytics

Currently, the app does not require strictly secret environment variables for basic functionality as the form submission is simulated.

To enable real analytics:
1.  Add your analytics snippet (Google Analytics, Plausible, etc.) to `index.html` in the `<head>` or `<body>` as required by the provider.
2.  Alternatively, use a library like `react-ga4` and initialize it in `App.tsx`.

## Testing

To perform a basic smoke test of the form:
1.  Run the app locally.
2.  Scroll to the "Join Early Access" section.
3.  Try clicking "Get Early Access" without filling fields. Verify HTML5 validation or custom error states appear.
4.  Enter an invalid email (e.g., "test@"). Verify the error message "Please enter a valid email address." appears.
5.  Enter valid data (Name: "Test", Email: "test@example.com").
6.  Click submit. Verify the button changes to a loading state ("Securing your spot...").
7.  Wait 1.5 seconds. Verify the success message ("You're on the list!") appears.

## Project Structure

```
/
├── index.html          # Entry HTML
├── index.tsx           # React entry point
├── App.tsx             # Main application component
├── components/         # React components
│   ├── Layout.tsx      # Header/Footer wrapper
│   ├── Hero.tsx        # Hero section
│   ├── ...
└── README.md           # Documentation
```
