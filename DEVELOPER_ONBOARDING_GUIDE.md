# Volttera RMS - Developer Onboarding Guide

Welcome to the Volttera RMS development team! This guide will help you get up to speed with our solar plant management system and establish an effective development workflow.

## 🚀 Project Overview

Volttera RMS is a comprehensive solar plant monitoring and management system that provides:
- Real-time monitoring and data visualization
- AI-powered predictive maintenance
- Professional Solar Design Studio for pre-EPC sales
- Customer management and access control
- Mobile app for field technicians
- Advanced analytics and reporting

**Current Status**: The system is feature-complete with 6 fully functional modules and professional-grade design tools. All major components are operational and being used in production.

## 🛠 Development Setup

### Prerequisites
- Node.js 20+ 
- TypeScript knowledge
- React 18 experience
- Basic understanding of Express.js and PostgreSQL

### Quick Start
```bash
# The project is already set up in Replit
# Simply run the development server
npm run dev

# Access the application at localhost:5000
# Default admin credentials: admin@volttera.in / admin123
```

### Environment
- **Frontend**: React 18 + TypeScript + Vite
- **Backend**: Express.js + TypeScript + WebSocket
- **Database**: PostgreSQL (Neon hosted) with Drizzle ORM
- **UI**: shadcn/ui components + Tailwind CSS
- **State Management**: TanStack React Query

## 📁 Codebase Structure

```
├── client/src/                 # Frontend React application
│   ├── components/
│   │   ├── dashboard/         # Main dashboard components
│   │   │   ├── sections/      # Each dashboard section (Overview, Plants, etc.)
│   │   │   └── NavigationConfig.tsx  # Navigation structure
│   │   └── ui/                # shadcn/ui components
│   ├── pages/                 # Page components
│   ├── lib/                   # Utilities and configurations
│   └── hooks/                 # Custom React hooks
├── server/                    # Backend Express API
│   ├── services/              # Business logic services
│   ├── routes.ts              # API endpoints
│   ├── storage.ts             # Database operations
│   └── db.ts                  # Database connection
├── shared/
│   └── schema.ts              # Shared TypeScript types and Drizzle schema
└── Documentation files        # Setup guides and technical specs
```

## 🏗 System Architecture

### Frontend Architecture
- **Component-based**: Modular React components with TypeScript
- **Routing**: Wouter for client-side navigation
- **State Management**: React Query for server state, React hooks for local state
- **Styling**: Tailwind CSS with consistent gradient-based design system
- **Charts**: Recharts for data visualization

### Backend Architecture
- **RESTful API**: Express.js with TypeScript
- **Real-time**: WebSocket integration for live data updates
- **Authentication**: JWT-based with role-based access control
- **Database**: PostgreSQL with Drizzle ORM for type-safe operations

### Key Features
1. **Dashboard Sections**: Overview, Plants, Monitoring, Weather, Alerts, Reports, Users, Settings, Solar Design Studio
2. **Real-time Data**: Live updates via WebSocket for monitoring and alerts
3. **Authentication**: Super Admin and Customer roles with different access levels
4. **Solar Design Studio**: 6 professional-grade design tools for pre-EPC sales
5. **Mobile App**: Field technician tools with offline capabilities
6. **AI Integration**: Predictive maintenance and advanced analytics

## 🎯 Current Development Priorities

### High Priority Tasks
1. **Performance Optimization**
   - Optimize chart rendering performance
   - Implement data pagination for large datasets
   - Add caching strategies for frequently accessed data

2. **Mobile Responsiveness**
   - Enhance mobile experience across all dashboard sections
   - Optimize Solar Design Studio for tablet use
   - Improve touch interactions

3. **Data Integration**
   - Expand Modbus protocol support
   - Add support for additional inverter brands
   - Enhance weather data integration

### Medium Priority Tasks
1. **User Experience Improvements**
   - Add more interactive tutorials
   - Implement contextual help system
   - Enhance error messaging and validation

2. **Advanced Features**
   - Expand AI predictive capabilities
   - Add more visualization options
   - Implement advanced reporting templates

## 💻 Development Workflow

### Daily Workflow
1. **Start Development Server**: `npm run dev`
2. **Check Application**: Verify all sections load correctly
3. **Database Operations**: Use `npm run db:push` for schema changes
4. **Testing**: Test changes across different user roles and screen sizes

### Code Standards
1. **TypeScript**: Strict typing, use shared types from `shared/schema.ts`
2. **Components**: Follow existing patterns, use shadcn/ui components
3. **Styling**: Use Tailwind CSS classes, maintain design consistency
4. **API**: RESTful endpoints with proper error handling and validation

### Key Conventions
- **File Naming**: kebab-case for files, PascalCase for components
- **State Management**: React Query for server state, useState for local state
- **Error Handling**: Proper error boundaries and user-friendly messages
- **Responsive Design**: Mobile-first approach with consistent breakpoints

## 🔧 Important Technical Details

### Database Schema
- Located in `shared/schema.ts`
- Uses Drizzle ORM with PostgreSQL
- Includes users, plants, sensor data, weather data, alerts, maintenance records

### Authentication Flow
- JWT-based authentication
- Role-based access (Super Admin, Customer)
- Automatic token refresh
- Protected routes with proper role checking

### Real-time Features
- WebSocket server on port 8080
- Live data updates for monitoring
- Real-time alerts and notifications
- Automatic reconnection handling

### Solar Design Studio
- 6 professional design tools: Shading Analysis, Electrical Design, Performance Modeling, Cost Calculator, Site Survey, Compliance Check
- Industry-standard calculations and parameters
- Professional-grade interfaces for EPC sales process

## 📋 Next Steps for New Developer

### Week 1: Familiarization
1. **Environment Setup**: Run the application and explore all dashboard sections
2. **Code Review**: Examine key components in `client/src/components/dashboard/`
3. **Database Understanding**: Study `shared/schema.ts` and test API endpoints
4. **Documentation Review**: Read technical specs and setup guides

### Week 2: Small Contributions
1. **UI Improvements**: Start with styling fixes or small component enhancements
2. **Bug Fixes**: Address any minor issues in existing functionality
3. **Testing**: Test the application thoroughly and report any issues
4. **Code Quality**: Review and improve existing code where possible

### Week 3: Feature Development
1. **Choose Priority Task**: Select from the high-priority list above
2. **Implementation**: Follow existing patterns and code standards
3. **Testing**: Ensure changes work across different scenarios
4. **Documentation**: Update relevant documentation

## 🔍 Key Files to Understand

1. **`client/src/components/dashboard/sections/SolarDesignStudio.tsx`**: Complete Solar Design Studio implementation
2. **`shared/schema.ts`**: Database schema and TypeScript types
3. **`server/routes.ts`**: All API endpoints and business logic
4. **`client/src/components/dashboard/NavigationConfig.tsx`**: Dashboard navigation structure
5. **`server/storage.ts`**: Database operations and data access layer

## 🚨 Important Notes

- **No Mock Data**: The system uses real data, avoid placeholder/mock data
- **Responsive Design**: All new features must work on mobile and desktop
- **Performance**: Consider performance impact of new features
- **Security**: Follow authentication and authorization patterns
- **Code Quality**: Maintain high code quality and follow existing patterns

## 📞 Getting Help

- **Documentation**: Check existing MD files for technical specifications
- **Code Patterns**: Look at existing components for implementation examples
- **Database**: Use Drizzle ORM patterns from existing code
- **UI Components**: Use shadcn/ui components from the existing library

## 🎯 Success Metrics

Your success will be measured by:
1. **Code Quality**: Clean, maintainable, and well-documented code
2. **User Experience**: Improvements in usability and performance
3. **Feature Delivery**: Timely completion of assigned tasks
4. **System Stability**: No breaking changes or regressions
5. **Innovation**: Creative solutions and valuable feature additions

Ready to start building the future of solar plant management! 🌟