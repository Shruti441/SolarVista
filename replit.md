# Volttera RMS - Solar Plant Management System

## Overview
Volttera RMS is a comprehensive solar plant monitoring and management system. It provides real-time monitoring, data visualization, and management capabilities for solar power installations, featuring a modern dashboard for tracking performance, weather conditions, alerts, and system administration. It offers extensive PDF/Excel reporting and is compatible with industrial solar data loggers and weather sensors. The project aims to provide a scalable and maintainable solution for solar plant management, with a clear vision for market potential in the renewable energy sector.

## Recent Changes (January 2025)
- **Complete Customer Management System**: Full admin workflow for customer onboarding and plant access control:
  - Customer Creation: Form with secure 12-character password generation including symbols
  - Plant Assignment System: Select and assign specific plants to each customer account
  - Access Control Implementation: Customers only see their assigned plants across all dashboard sections
  - Customer Information Management: Complete profile management with company details and contact info
  - Status Management: Admin toggle to enable/disable customer access with real-time updates
  - Backend Integration: Complete REST API endpoints for customer CRUD operations with database relationships
- **Enhanced AI Predictive Maintenance System**: Complete implementation of advanced machine learning capabilities:
  - Advanced ML Service: Real anomaly detection algorithms using multiple techniques (Z-Score, Isolation Forest, LSTM)
  - Sophisticated AI Models: Failure prediction using Weibull survival analysis and Monte Carlo simulations
  - Real-time Data Pipeline: Multi-stage processing with data validation, enrichment, and ML inference
  - Smart Health Scoring: Ensemble methods combining age, performance, maintenance history, and operating conditions
  - AI-Driven Recommendations: Cost-optimized maintenance suggestions with ROI calculations and priority optimization
- **Comprehensive Mobile App for Field Technicians**: Full-featured mobile application with professional-grade functionality:
  - Complete Work Order Management: Interactive cards with priority indicators, status tracking, and real-time updates
  - Advanced Photo Capture System: Modal interface with GPS tagging, descriptions, and automatic cloud sync
  - Robust Offline Sync Functionality: Complete offline mode support with intelligent data synchronization
  - Professional Field Tools Suite: Environmental readings, electrical measurements, QR scanner, GPS location, diagnostics
  - Comprehensive Backend API: Mobile-specific REST endpoints for work orders, photo uploads, field readings, and reports
  - Smart Battery & Connectivity Management: Real-time status monitoring and optimization for field work
- **Data Logger Subsections Enhancement**: Completed comprehensive implementation of all three Data Logger subsections with distinct functionality:
  - Modbus Configuration: TCP/IP and RTU settings, register mapping, connection testing
  - Connectivity Status: Real-time monitoring, device analytics, network diagnostics
  - Testing Tools: Manual register testing, performance analytics, diagnostic history
- **Navigation System**: All dashboard sections and subsections now have proper routing and functional content
- **Live Map Integration**: Interactive solar plant markers with real-time data and detail views
- **Python Data Simulation**: Comprehensive data simulator generating realistic solar plant data every 8 seconds
- **Complete Setup Documentation**: Created comprehensive setup guides, environment templates, and deployment documentation for local and production environments
- **Indian Rupee Currency Integration**: Updated all financial analysis sections to display amounts in Indian Rupees (₹) instead of USD ($) for better localization support

## User Preferences
Preferred communication style: Simple, everyday language.

## System Architecture
### Frontend Architecture
The frontend is built with React 18 and TypeScript, utilizing a component-based architecture. Key technologies include `shadcn/ui` (built on Radix UI) for components, Tailwind CSS for styling, React Query for server state management, Wouter for routing, and Recharts for data visualization. Vite is used as the build tool. The UI/UX prioritizes a modern aesthetic with custom design tokens and consistent gradient-based color schemes (blue, green, orange, purple, emerald) applied across components, KPI cards, and navigation elements.

### Backend Architecture
The backend is a RESTful API built with Express.js and TypeScript. It uses PostgreSQL (hosted on Neon) with Drizzle ORM for data persistence. Authentication is JWT-based with bcrypt for password hashing. WebSocket support is integrated for real-time data updates.

### Data Storage Solutions
PostgreSQL on Neon serves as the primary database, managed with Drizzle ORM for type-safe operations and schema migrations. The schema covers users, plants, sensor data, weather data, alerts, and historical records, with extensions for inverters, maintenance, energy storage, and financial tracking.

### Key Features and System Design
- **Authentication System**: JWT-based with role-based access control (Super Admin, Customer).
- **Dashboard Components**: Modules for Overview, Plants, Monitoring, Weather, Alerts, Reports, Users, and Settings.
- **Data Visualization**: Real-time charts for power generation, irradiance correlation, weather, and performance ratios.
- **Real-time Features**: WebSocket integration for live data updates, automatic refresh, and alert notifications.
- **Data Flow**: Data collection from sensors, server processing to PostgreSQL, WebSocket broadcasting for updates, frontend visualization, alert generation, and historical analysis.
- **Plant Management System**: Comprehensive component for plant onboarding, customer account creation, and configuration forms.
- **Universal Compatibility**: Supports industrial protocols like Modbus TCP/RTU, SunSpec, IEC 61850, MQTT, and HTTP API. Compatible with major inverter brands.
- **Energy Storage System**: Battery overview, AI-powered optimization (peak shaving, load shifting), health monitoring, and advanced charting.
- **Predictive Maintenance**: ML-powered system for equipment health monitoring, anomaly detection, failure prediction, and maintenance scheduling.
- **Live Interactive Map View**: Real-time plant locations, status indicators, interactive markers with live data, and detailed info cards.
- **Reporting System**: PDF and Excel report generation for performance, financial, technical, and environmental data, configurable by time periods for both admin and customer roles.
- **Advanced Analytics Dashboard**: Comprehensive visualizations (charts, KPI cards) for performance, forecast, energy flow, and health monitoring.
- **Security Considerations**: JWT authentication, password hashing, role-based access control, secure database connections, and Zod schema validation for input.

## External Dependencies
### UI and Styling
- Radix UI primitives
- Tailwind CSS
- Lucide React (iconography)
- Class Variance Authority

### Data and State Management
- TanStack React Query
- Recharts
- React Hook Form
- Zod (validation)

### Backend Services
- Neon PostgreSQL
- WebSocket server
- Bcrypt
- JSON Web Tokens

### Development Tools
- TypeScript
- Vite
- Drizzle Kit
- ESBuild

### Third-Party APIs
- OpenWeatherMap
- Solcast
- Visual Crossing
- Meteomatics