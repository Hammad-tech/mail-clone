# MailClone - MailerLite Clone

A full-stack email marketing platform built with React, TypeScript, Express.js, and PostgreSQL.

## Features

- **Campaign Management**: Create, edit, and track email campaigns
- **Subscriber Management**: Manage subscribers, groups, and statistics
- **Admin Panel**: Comprehensive admin interface for all data management
- **Real-time Analytics**: Campaign reports with detailed metrics
- **Template Management**: Upload and manage email templates
- **Responsive Design**: Modern UI built with Tailwind CSS

## Tech Stack

- **Frontend**: React, TypeScript, Vite, Tailwind CSS, shadcn/ui
- **Backend**: Express.js, TypeScript, Drizzle ORM
- **Database**: PostgreSQL
- **Deployment**: Vercel/Render ready

## Local Development

### Prerequisites

- Node.js 18+ 
- PostgreSQL database
- npm or yarn

### Setup

1. **Clone the repository**
   ```bash
   git clone <your-repo-url>
   cd MailClone
   ```

2. **Install dependencies**
   ```bash
   npm install
   ```

3. **Environment Setup**
   Create a `.env` file in the root directory:
   ```env
   DATABASE_URL=postgresql://username:password@localhost:5432/mailclone
   NODE_ENV=development
   PORT=5000
   ```

4. **Database Setup**
   ```bash
   npm run db:push
   ```

5. **Start Development Server**
   ```bash
   npm run dev
   ```

   The application will be available at:
   - Frontend: http://localhost:5173
   - Backend API: http://localhost:5000

## Deployment

### Option 1: Vercel (Recommended)

1. **Push to GitHub**
   ```bash
   git add .
   git commit -m "Initial commit"
   git push origin main
   ```

2. **Deploy on Vercel**
   - Go to [vercel.com](https://vercel.com)
   - Import your GitHub repository
   - Add environment variables:
     - `DATABASE_URL`: Your PostgreSQL connection string
     - `NODE_ENV`: `production`
   - Deploy

### Option 2: Render

1. **Push to GitHub** (same as above)

2. **Deploy on Render**
   - Go to [render.com](https://render.com)
   - Create a new Web Service
   - Connect your GitHub repository
   - Configure:
     - **Build Command**: `npm run build`
     - **Start Command**: `npm start`
     - **Environment Variables**:
       - `DATABASE_URL`: Your PostgreSQL connection string
       - `NODE_ENV`: `production`
       - `PORT`: `5000`

## Environment Variables

| Variable | Description | Required |
|----------|-------------|----------|
| `DATABASE_URL` | PostgreSQL connection string | Yes |
| `NODE_ENV` | Environment (development/production) | Yes |
| `PORT` | Server port (default: 5000) | No |

## Database Schema

The application uses the following main tables:
- `campaigns` - Email campaigns
- `subscribers` - Email subscribers
- `groups` - Subscriber groups
- `campaign_reports` - Campaign analytics
- `forms`, `sites`, `automations` - Landing page data

## API Endpoints

### Campaigns
- `GET /api/campaigns` - List campaigns
- `POST /api/campaigns` - Create campaign
- `PUT /api/campaigns/:id` - Update campaign
- `DELETE /api/campaigns/:id` - Delete campaign

### Subscribers
- `GET /api/subscribers` - List subscribers
- `POST /api/subscribers` - Create subscriber
- `PUT /api/subscribers/:id` - Update subscriber

### Admin
- `GET /api/admin-config` - Get admin configuration
- `PUT /api/admin-config` - Update admin configuration

## Contributing

1. Fork the repository
2. Create a feature branch
3. Make your changes
4. Test thoroughly
5. Submit a pull request

## License

MIT License - see LICENSE file for details
