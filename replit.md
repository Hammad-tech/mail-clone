# Overview

This is a full-stack email marketing dashboard application built as a MailerLite clone. The project provides a comprehensive email campaign management system with subscriber management, campaign analytics, and dashboard metrics. It features a React frontend with shadcn/ui components, an Express.js backend API, and PostgreSQL database integration through Drizzle ORM.

# User Preferences

Preferred communication style: Simple, everyday language.

## Recent Changes (August 22, 2025)
- Completed comprehensive admin panel with consolidated dashboard metrics control
- All dashboard metrics (Subscribers, Campaigns, Automations, Forms, Sites) now managed in single Dashboard section of admin panel
- Added Campaign Performance by Month editable table with real-time updates
- Updated dashboard to use admin-controlled data for all sections instead of hardcoded values
- Charts and graphs dynamically respond to admin-controlled values in real-time
- Forms and Sites tabs now reserved for individual page management, not dashboard metrics
- Each admin section has dedicated save buttons with proper form validation and API integration

## Layout Requirements
- Minimal gap between left navigation and main content area
- Pixel-perfect accuracy with iterative refinements based on screenshot comparisons
- Use person symbols (👤) for subscriber/user counts
- Top Email clients table displays maximum 10 entries with pagination
- Reading environment and Top email clients components must have matching vertical heights
- Proper dividers between data sections and correct vertical alignment
- Campaign reports must show unique data per campaign, not hardcoded values

# System Architecture

## Frontend Architecture

The frontend is built with **React** and **TypeScript**, utilizing Vite as the build tool for fast development and optimized production builds. The UI is constructed using **shadcn/ui** components built on top of **Radix UI primitives** and styled with **Tailwind CSS** for consistent design.

**State Management**: Uses **TanStack Query** (React Query) for server state management, providing caching, synchronization, and data fetching capabilities. Client-side routing is handled by **Wouter** for lightweight navigation.

**Styling System**: Implements a design system using CSS custom properties for theming, supporting both light and dark modes. The color palette matches MailerLite's brand identity with green accent colors.

## Backend Architecture

The backend follows a **RESTful API** design pattern using **Express.js** with TypeScript. The server implements a clean separation of concerns with distinct layers:

- **Routes Layer**: Handles HTTP requests and response formatting
- **Storage Layer**: Abstracts database operations with a well-defined interface
- **Schema Layer**: Shared data models and validation schemas using Zod

**API Design**: Provides endpoints for dashboard metrics, subscriber management, campaign operations, and analytics data with proper error handling and request validation.

## Data Storage Solutions

Uses **PostgreSQL** as the primary database with **Drizzle ORM** for type-safe database operations. The database is hosted on **Neon** (serverless PostgreSQL) for scalable cloud deployment.

**Schema Design**: Implements relational data models for users, subscribers, campaigns, dashboard metrics, subscriber growth tracking, and campaign performance analytics. All tables use UUID primary keys for distributed system compatibility.

**Migration Strategy**: Utilizes Drizzle Kit for database schema migrations with configuration for PostgreSQL dialect.

## Development and Build Configuration

**Development Setup**: Vite dev server with hot module replacement and React Fast Refresh for optimal developer experience. The backend runs with tsx for TypeScript execution and automatic reloading.

**Build Process**: Frontend builds to static assets served from dist/public, while the backend compiles to ESM format for Node.js execution. The build process uses esbuild for fast bundling.

**Path Resolution**: Implements consistent import aliases (@, @shared, @assets) across both frontend and backend for clean module imports.

# External Dependencies

## Database and Storage
- **@neondatabase/serverless**: Neon PostgreSQL serverless driver with WebSocket support
- **Drizzle ORM**: Type-safe database operations with PostgreSQL dialect
- **connect-pg-simple**: PostgreSQL session store for Express sessions

## Frontend Framework and UI
- **React 18**: Component-based UI framework with modern hooks
- **Vite**: Fast build tool and development server
- **Wouter**: Lightweight client-side routing
- **TanStack Query**: Server state management and data fetching

## UI Components and Styling
- **shadcn/ui**: Pre-built component library based on Radix UI
- **Radix UI**: Headless UI primitives for accessibility
- **Tailwind CSS**: Utility-first CSS framework
- **Lucide React**: Icon library for consistent iconography

## Development and Build Tools
- **TypeScript**: Static type checking across the entire stack
- **ESBuild**: Fast JavaScript bundler for production builds
- **PostCSS**: CSS processing with Tailwind and Autoprefixer
- **tsx**: TypeScript execution for development server

## Data Validation and Utilities
- **Zod**: Schema validation for API endpoints and data models
- **date-fns**: Date manipulation utilities
- **clsx/cn**: Conditional className utilities for styling