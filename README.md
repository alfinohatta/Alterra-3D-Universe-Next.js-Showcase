# Alterra 3D Universe - Next.js Showcase

Welcome to the Alterra 3D Universe project! This is a modern, visually-rich single-page application built with Next.js and designed to showcase Alterra's services with a stunning, interactive 3D aesthetic.

## Project Overview

This project is a single-page landing site featuring multiple sections that highlight different aspects of a fictional company, "Altra." It leverages modern web technologies to create an immersive and engaging user experience with hyper-realistic 3D effects, dynamic lighting, and smooth animations.

### Tech Stack

- **Framework**: [Next.js](https://nextjs.org/) (with App Router)
- **Language**: [TypeScript](https://www.typescriptlang.org/)
- **UI Components**: [ShadCN UI](https://ui.shadcn.com/)
- **Styling**: [Tailwind CSS](https://tailwindcss.com/)
- **Icons**: [Lucide React](https://lucide.dev/guide/packages/lucide-react)

## Project Structure

The project is organized following standard Next.js conventions, with a clear separation of concerns.

```
/
├── public/                 # Static assets
├── src/
│   ├── app/                # Next.js App Router
│   │   ├── globals.css     # Global styles and Tailwind directives
│   │   ├── layout.tsx      # Root layout
│   │   └── page.tsx        # Main page component
│   ├── components/
│   │   ├── common/         # Shared components (e.g., Header, Footer)
│   │   ├── sections/       # Components for each section of the page
│   │   └── ui/             # ShadCN UI components
│   ├── hooks/              # Custom React hooks
│   └── lib/                # Utility functions
├── .env                    # Environment variables (if any)
├── next.config.ts          # Next.js configuration
├── package.json            # Project dependencies and scripts
└── README.md               # This file
```

## Getting Started

Follow these instructions to get the project up and running on your local machine for development and testing.

### Prerequisites

- [Node.js](https://nodejs.org/) (v18 or later recommended)
- [npm](https://www.npmjs.com/) or [yarn](https://yarnpkg.com/)

### Installation

1.  **Clone the repository:**
    ```bash
    git clone <repository-url>
    cd <repository-directory>
    ```

2.  **Install dependencies:**
    Using npm:
    ```bash
    npm install
    ```
    Or using yarn:
    ```bash
    yarn install
    ```

### Running the Development Server

Once the dependencies are installed, you can start the local development server:

```bash
npm run dev
```

This will start the application in development mode with hot-reloading enabled. Open [http://localhost:9002](http://localhost:9002) in your browser to see the result.

You can start editing the page by modifying `src/app/page.tsx`. The page auto-updates as you edit the file.

### Building for Production

To create a production-ready build of the application, run:

```bash
npm run build
```

This command bundles the application for production, optimizing it for the best performance. The built assets will be located in the `.next` directory.

### Running in Production Mode

After building the project, you can start the application in production mode:

```bash
npm run start
```

This will run the optimized version of the application.
