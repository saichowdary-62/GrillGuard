# RRV Invisible Grills - Business Website

## Overview

RRV Invisible Grills is a modern business website showcasing invisible grill installation services. The application is built as a full-stack web solution with a React frontend and Express backend, designed to present the company's services, gallery, benefits, and contact information in an engaging, animated interface. The site features smooth animations, responsive design, and integrated WhatsApp communication for customer inquiries.

## User Preferences

Preferred communication style: Simple, everyday language.

## System Architecture

### Frontend Architecture
- **Framework**: React 18 with TypeScript for type safety and modern development practices
- **Styling**: Tailwind CSS with shadcn/ui component library for consistent, professional UI components
- **Animations**: Framer Motion for smooth page transitions, scroll-triggered animations, and interactive elements
- **Routing**: Wouter for lightweight client-side routing
- **State Management**: TanStack React Query for server state management and caching
- **Build Tool**: Vite for fast development and optimized production builds

### Backend Architecture  
- **Framework**: Express.js with TypeScript for the REST API server
- **Storage Layer**: Abstracted storage interface with in-memory implementation (MemStorage) for user data
- **Development Setup**: Custom Vite integration for seamless full-stack development experience
- **Request Logging**: Built-in middleware for API request/response logging and performance monitoring

### Database Design
- **Schema**: Drizzle ORM with PostgreSQL dialect for type-safe database operations
- **User Model**: Basic user entity with id, username, and password fields
- **Validation**: Zod schemas for runtime type validation integrated with Drizzle

### UI Component System
- **Design System**: shadcn/ui components built on Radix UI primitives
- **Theme**: Custom color palette with CSS variables for consistent theming
- **Typography**: Google Fonts integration (Poppins, Roboto, Fira Code)
- **Responsive Design**: Mobile-first approach with Tailwind's responsive utilities

### Development Workflow
- **Build Process**: Separate client and server builds with esbuild for server bundling
- **Development Server**: Hot module replacement and error overlay for enhanced developer experience
- **Database Management**: Drizzle Kit for schema migrations and database operations

## External Dependencies

### Core Framework Dependencies
- **React Ecosystem**: React 18, React DOM, React Query for state management
- **Build Tools**: Vite for bundling, esbuild for server compilation
- **TypeScript**: Full TypeScript support across frontend and backend

### Database & ORM
- **Drizzle ORM**: Type-safe database operations with PostgreSQL support
- **Neon Database**: Serverless PostgreSQL database provider
- **Connection Management**: PostgreSQL session store for persistent sessions

### UI Component Libraries
- **Radix UI**: Comprehensive set of accessible, unstyled UI primitives
- **Tailwind CSS**: Utility-first CSS framework for rapid styling
- **Lucide React**: Modern icon library for consistent iconography
- **Framer Motion**: Advanced animation library for smooth interactions

### Development & Testing
- **Form Handling**: React Hook Form with Hookform Resolvers for form validation
- **Date Utilities**: date-fns for date manipulation and formatting
- **Carousel**: Embla Carousel for image galleries and sliders

### Communication Integration  
- **WhatsApp Integration**: Direct WhatsApp messaging links for customer inquiries
- **Contact Forms**: Built-in contact system with phone and messaging options