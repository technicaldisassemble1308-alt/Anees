# Proposal Website

## Overview

This is a romantic proposal website designed to create an intimate, personalized digital experience for marriage proposals. The application serves as an interactive storytelling platform that guides users through relationship memories, photos, music, and personal messages before culminating in the actual proposal moment. Built with modern web technologies, it combines emotional design elements with smooth animations to create a memorable and shareable experience.

## User Preferences

Preferred communication style: Simple, everyday language.

## System Architecture

### Frontend Architecture
The application uses a **React-based single-page application (SPA)** architecture with TypeScript for type safety. The frontend leverages:

- **Component-based structure**: Modular React components for different proposal sections (dashboard, photo gallery, music player, message center, final proposal)
- **State management**: Local React state with useState hooks for navigation between different views
- **Routing**: Wouter for lightweight client-side routing
- **Animation framework**: Framer Motion for smooth transitions and romantic animations
- **UI component library**: Radix UI primitives with custom Tailwind CSS styling following shadcn/ui patterns

### Styling and Design System
The application implements a **romantic design system** with:

- **Color palette**: Deep burgundy primary colors with soft rose accents, warm charcoal for dark mode
- **Typography**: Playfair Display for headings (romantic serif), Inter for body text, Dancing Script for special quotes
- **Layout system**: Tailwind CSS with consistent spacing units (4, 8, 16, 24)
- **Theme support**: Light/dark mode toggle with CSS custom properties
- **Component variants**: Class variance authority for consistent button and component styling

### Backend Architecture
The backend follows a **lightweight Express.js REST API** pattern with:

- **Server framework**: Express.js with TypeScript
- **Development tooling**: Vite for hot module replacement and fast development builds
- **Build process**: ESBuild for production bundling with external package handling
- **File serving**: Static file serving for production builds

### Data Layer
The application uses **Drizzle ORM** with PostgreSQL for data persistence:

- **Database**: PostgreSQL with Neon serverless hosting
- **ORM**: Drizzle ORM for type-safe database operations
- **Schema**: Simple user management schema with username/password authentication
- **Migration strategy**: Drizzle Kit for schema migrations

### Authentication and State Management
Currently implements **basic user model** with provisions for:

- **User storage**: In-memory storage interface with PostgreSQL backend option
- **Session handling**: Express session management capabilities
- **Query management**: TanStack Query for client-side data fetching and caching

## External Dependencies

### UI and Styling
- **Radix UI**: Accessible component primitives for dialogs, buttons, forms, and interactive elements
- **Tailwind CSS**: Utility-first CSS framework for responsive design
- **Framer Motion**: Animation library for smooth transitions and interactive elements
- **Lucide React**: Icon library for consistent iconography

### Development and Build Tools
- **Vite**: Fast development server and build tool with HMR support
- **TypeScript**: Type safety across the entire application
- **ESBuild**: High-performance JavaScript bundler for production builds
- **PostCSS**: CSS processing with Tailwind CSS integration

### Database and ORM
- **Neon Database**: Serverless PostgreSQL hosting
- **Drizzle ORM**: TypeScript ORM for database operations
- **Drizzle Kit**: Database migration and schema management tools

### Fonts and Assets
- **Google Fonts**: Playfair Display, Inter, and Dancing Script for typography
- **Generated Images**: Placeholder romantic images stored in attached_assets directory
- **Replit Integration**: Development environment integration with cartographer plugin

### Backend Dependencies
- **Express.js**: Web application framework
- **Connect PG Simple**: PostgreSQL session store for Express
- **Date-fns**: Date manipulation utilities
- **Zod**: Schema validation library for type safety