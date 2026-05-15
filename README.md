# Family Finance Manager

A modern, full-stack family expense and money management application built with Next.js, MongoDB, and shadcn/ui.

## Features

- 🔐 **Authentication** - Secure login and registration with NextAuth.js
- 📊 **Dashboard** - Visual analytics with charts and spending insights
- 💰 **Money Management** - Track expenses across Family, Personal, and Wife sections
- 🏦 **Account Management** - Manage balances, add income, and track transactions
- 📈 **Analytics** - Detailed spending trends and patterns
- 📄 **Reports** - Generate and download monthly PDF reports
- 🌓 **Dark Mode** - Full light/dark theme support
- 📱 **Responsive** - Mobile-first design that works on all devices

## Tech Stack

- **Frontend & Backend**: Next.js 15 (App Router)
- **Authentication**: NextAuth.js v5 with JWT
- **Database**: MongoDB with Mongoose
- **UI Components**: shadcn/ui
- **Styling**: Tailwind CSS
- **Charts**: Recharts
- **Forms**: React Hook Form + Zod
- **State Management**: Zustand
- **Icons**: Lucide React

## Getting Started

### Prerequisites

- Node.js 18+ 
- MongoDB (local or Atlas)

### Installation

1. Clone the repository:
\`\`\`bash
git clone <repository-url>
cd family-finance-app
\`\`\`

2. Install dependencies:
\`\`\`bash
npm install
\`\`\`

3. Set up environment variables:
Create a \`.env.local\` file in the root directory:
\`\`\`env
MONGODB_URI=mongodb://localhost:27017/family-finance
NEXTAUTH_SECRET=your-secret-key-change-in-production
NEXTAUTH_URL=http://localhost:3000
\`\`\`

4. Start MongoDB:
\`\`\`bash
# If using local MongoDB
mongod
\`\`\`

5. Run the development server:
\`\`\`bash
npm run dev
\`\`\`

6. Open [http://localhost:3000](http://localhost:3000) in your browser.

## Project Structure

\`\`\`
family-finance-app/
├── app/
│   ├── (dashboard)/          # Dashboard layout group
│   │   ├── dashboard/        # Main dashboard
│   │   ├── money-management/ # Expense tracking
│   │   ├── accounts/         # Account management
│   │   ├── reports/          # PDF reports
│   │   └── analytics/        # Analytics page
│   ├── api/                  # API routes
│   │   ├── expenses/         # Expense endpoints
│   │   ├── accounts/         # Account endpoints
│   │   └── dashboard/        # Dashboard data
│   └── layout.tsx
├── components/
│   ├── ui/                   # shadcn/ui components
│   ├── layout/               # Layout components
│   ├── dashboard/            # Dashboard widgets
│   ├── expenses/             # Expense components
│   ├── accounts/             # Account components
│   └── charts/               # Chart components
├── lib/
│   ├── mongodb.ts            # Database connection
│   ├── utils.ts              # Utility functions
│   ├── constants.ts          # App constants
│   └── validations.ts        # Zod schemas
├── models/                   # Mongoose models
│   ├── Expense.ts
│   ├── Account.ts
│   └── Transaction.ts
├── store/                    # Zustand stores
├── types/                    # TypeScript types
└── styles/
\`\`\`

## Features in Detail

### Authentication
- Secure user registration and login
- JWT-based sessions
- Password hashing with bcrypt
- Protected routes
- User profile management
- Logout functionality

### Dashboard
- Total balance overview across all accounts
- Monthly spending summary
- Section-wise spending breakdown
- Top spending categories
- Recent transactions
- Monthly trend charts

### Money Management
- Add, edit, and delete expenses
- Filter by section (Family, Personal, Wife)
- Categorize expenses
- Track payment methods
- Add notes and tags
- Support for recurring expenses

### Account Management
- Separate accounts for Family, Personal, and Wife
- Add income
- Withdraw money
- Transfer between accounts
- Track total income and expenses
- Real-time balance updates

### Analytics
- Monthly spending trends
- Category-wise analysis
- Section-wise comparison
- Visual charts and graphs

### Reports
- Generate monthly PDF reports
- Comprehensive expense summaries
- Charts and visualizations
- Export functionality

## Database Schema

### User
- name: string
- email: string (unique)
- password: string (hashed)
- image: string (optional)
- emailVerified: Date (optional)

### Expense
- title: string
- amount: number
- category: string
- section: 'family' | 'personal' | 'wife'
- date: Date
- notes: string (optional)
- paymentMethod: string (optional)
- recurring: boolean (optional)
- tags: string[] (optional)

### Account
- section: 'family' | 'personal' | 'wife'
- balance: number
- totalIncome: number
- totalExpense: number

### Transaction
- type: 'income' | 'expense' | 'transfer'
- amount: number
- section: string
- fromSection: string (for transfers)
- toSection: string (for transfers)
- description: string
- date: Date

## Future Enhancements

- [x] User authentication
- [ ] Email verification
- [ ] Password reset
- [ ] OAuth providers (Google, GitHub)
- [ ] Budget limits and alerts
- [ ] Recurring expense automation
- [ ] Advanced filtering and search
- [ ] Export to Excel/CSV
- [ ] Multi-currency support
- [ ] Receipt upload and OCR
- [ ] Expense sharing and splitting
- [ ] Mobile app (React Native)
- [ ] Email notifications

## Contributing

Contributions are welcome! Please feel free to submit a Pull Request.

## License

MIT License
