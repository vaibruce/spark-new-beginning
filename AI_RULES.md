# AI Development Rules for FreeBee Project

This document outlines the technical stack and provides clear guidelines for the AI developer on how to build and modify this application.

## Tech Stack

This project is built with a modern, robust, and efficient tech stack:

-   **Framework:** React with Vite for a fast and modern development experience.
-   **Language:** TypeScript for strong typing and improved code quality.
-   **Styling:** Tailwind CSS for a utility-first approach to styling.
-   **UI Components:** shadcn/ui provides a set of pre-built, accessible, and customizable components.
-   **Routing:** React Router DOM is used for all client-side routing and navigation.
-   **Icons:** Lucide React for a comprehensive and consistent set of icons.
-   **Data Fetching & State:** TanStack Query (React Query) for managing server state, caching, and asynchronous operations.
-   **Forms:** React Hook Form for performant form state management, paired with Zod for schema-based validation.

## Library Usage Guidelines

To maintain consistency and quality, please adhere to the following rules when adding or modifying features:

### 1. UI and Components

-   **Primary UI Library:** ALWAYS use **shadcn/ui** components from `@/components/ui/*` for all standard UI elements (e.g., `Button`, `Input`, `Card`, `Dialog`, `Select`).
-   **Custom Components:** Create new components in `src/components/` for specific application features (e.g., `ProductCard`, `Hero`). These custom components should be composed of shadcn/ui components.
-   **DO NOT** create custom implementations for UI elements that already exist in shadcn/ui.

### 2. Styling

-   **Utility Classes:** Use **Tailwind CSS** utility classes directly in your JSX for all styling needs.
-   **Custom Styles:** For complex, reusable styles, define custom component classes in `src/index.css` using the `@layer components` directive (e.g., `.btn-hero`).
-   **Design System:** Adhere strictly to the design tokens (colors, fonts, spacing, radii) defined in `tailwind.config.ts` and the CSS variables in `src/index.css`.

### 3. Icons

-   **Icon Library:** Exclusively use icons from the **lucide-react** package. This ensures visual consistency across the application.

### 4. Routing and Navigation

-   **Router:** Use **React Router** for all page navigation.
-   **Route Definitions:** All top-level routes must be defined in `src/App.tsx`.
-   **Page Components:** New pages should be created as components within the `src/pages/` directory.
-   **Internal Links:** Use the `<Link>` component from `react-router-dom` for internal navigation instead of `<a>` tags to prevent full-page reloads.

### 5. Forms

-   **Form Management:** Use **React Hook Form** (`useForm` hook) to manage form state, validation, and submissions.
-   **Validation:** Use **Zod** to define validation schemas for your forms. Connect Zod schemas to React Hook Form using the `@hookform/resolvers/zod` resolver.

### 6. Data Fetching & Server State

-   **Data Fetching:** Use **TanStack Query (React Query)** for all asynchronous operations, including fetching, caching, and updating data from a server.
-   **Client State:** For simple, local component state, use React's built-in `useState` and `useReducer` hooks. Avoid introducing complex global state management libraries unless absolutely necessary.

### 7. File Structure

-   **Pages:** `src/pages/`
-   **Reusable Feature Components:** `src/components/`
-   **Base UI Components (shadcn):** `src/components/ui/`
-   **Custom Hooks:** `src/hooks/`
-   **Utility Functions:** `src/lib/`
-   **Static Assets (images, etc.):** `src/assets/`

By following these rules, we can ensure the codebase remains clean, consistent, and easy to maintain.