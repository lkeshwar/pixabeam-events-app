# PixaBeam Events Platform

A full-stack event management platform built for the PixaBeam technical assessment. Demonstrates modern database design and web development practices.

## 🚀 Live Application

**Frontend:** [Your Vercel URL]  
**Backend:** [Your Supabase Project URL]

## 📋 Assessment Requirements Delivered

### ✅ Part 1 - Database Design
- **Users Table**: Complete user management with UUID primary keys
- **Events Table**: Event creation with proper foreign key relationships  
- **RSVPs Table**: Attendance tracking with status constraints
- **Referential Integrity**: CASCADE delete rules implemented
- **Sample Data**: 10 users, 5 events, 20 RSVPs

### ✅ Part 2 - Bonus Application
- **Next.js 15** with TypeScript and App Router
- **Supabase Integration**: Real-time database operations
- **Responsive UI**: Built with Tailwind CSS
- **Production Deployment**: Hosted on Vercel


### Key Design Decisions
- **UUID Primary Keys**: Enhanced security and distribution readiness
- **CASCADE Deletes**: Automatic referential integrity maintenance
- **Data Validation**: CHECK constraints and composite UNIQUE constraints
- **Performance Optimization**: Indexes on foreign keys and query patterns

## 🛠️ Technology Stack

- **Frontend**: Next.js 15, React 18, TypeScript, Tailwind CSS
- **Backend**: Supabase (PostgreSQL)
- **Deployment**: Vercel
- **Database**: PostgreSQL with proper constraints and relationships

## 📦 Project Structure

```
pixabeam-events-app/
├── app/
│   ├── debug/                 # Connection testing page
│   │   └── page.tsx
│   ├── rsvp/
│   │   └── [eventId]/        # Dynamic RSVP route
│   │       └── page.tsx
│   ├── globals.css           # Global styles
│   ├── layout.tsx            # Root layout
│   └── page.tsx              # Homepage - Events listing
├── lib/
│   └── supabase.ts           # Supabase client configuration
├── database_dump.sql         # Complete database schema + data
├── .env.local               # Environment variables
└── README.md               # This file
```

## 🚀 Features Implemented

### Core Functionality
- **Events Listing**: Display all upcoming events with filtering
- **RSVP System**: Yes/No/Maybe responses with database persistence
- **Responsive Design**: Mobile-first Tailwind CSS implementation
- **Real-time Database**: Supabase PostgreSQL integration

### Database Operations
- **CRUD Operations**: Full Create, Read, Update, Delete capabilities
- **Data Integrity**: Proper constraints and validation rules
- **Relationships**: Correct foreign key implementations
- **Sample Data**: Comprehensive test dataset included

## ⚡ Quick Start

### Prerequisites
- Node.js 18+
- Supabase account
- Git

### Local Development
1. **Clone and setup**
   ```bash
   git clone [your-repo-url]
   cd pixabeam-events-app
   npm install
   ```

2. **Environment configuration**
   ```bash
   # Update .env.local with your Supabase credentials
   NEXT_PUBLIC_SUPABASE_URL=your_url
   NEXT_PUBLIC_SUPABASE_ANON_KEY=your_anon_key
   ```

3. **Run development server**
   ```bash
   npm run dev
   ```
   Visit: http://localhost:3000

### Database Setup
1. **Create Supabase project** at [supabase.com](https://supabase.com)
2. **Execute SQL schema** from `database_dump.sql`
3. **Disable RLS** for assessment demonstration
4. **Verify data insertion**

## 🎯 API Endpoints

### Frontend Routes
- `/` - Events listing page
- `/rsvp/[eventId]` - Individual event RSVP page
- `/debug` - Connection testing utility

### Database Operations
- **Events**: Full CRUD operations via Supabase client
- **RSVPs**: Upsert functionality with unique constraints
- **Users**: Read operations with proper relationships

## 🔧 Deployment

### Vercel Deployment
1. **Push code to GitHub repository**
2. **Connect repository to Vercel**
3. **Configure environment variables**
4. **Automatic deployments** on git push

### Environment Variables
```bash
NEXT_PUBLIC_SUPABASE_URL=https://your-project.supabase.co
NEXT_PUBLIC_SUPABASE_ANON_KEY=eyJhbGciOiJIUzI1NiIsInR59...
```

## 📊 Sample Data

### Included Datasets
- **10 Users**: Complete user profiles with unique emails
- **5 Events**: Diverse events with future dates and locations
- **20 RSVPs**: Comprehensive attendance responses across all events

### Data Validation
- Email uniqueness enforced
- RSVP status validation (Yes/No/Maybe only)
- Date integrity maintained
- Referential integrity through foreign keys

## 🚀 Performance Features

- **Database Indexing**: Optimized query performance
- **Client-side Caching**: Efficient data fetching
- **Code Splitting**: Automatic with Next.js App Router
- **Static Optimization**: Built-in Next.js optimizations

## 📞 Support & Contact

**Candidate:** [Eshwar L K]  
**Email:** [lkeshwar91@gm,ail.com]   
**GitHub:**  [https://github.com/lkeshwar]
