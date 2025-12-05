# PostsApp - CRUD Application

A modern, production-ready CRUD application built with **Next.js 16**, **React 19**, **TypeScript**, **Tailwind CSS 4**, and **Framer Motion**. This project demonstrates best practices in frontend development, including Atomic Design architecture, comprehensive testing, environment variable management with Zod validation, and beautiful UI with smooth animations.

![Next.js](https://img.shields.io/badge/Next.js-16-black?style=flat-square&logo=next.js)
![React](https://img.shields.io/badge/React-19-61DAFB?style=flat-square&logo=react)
![TypeScript](https://img.shields.io/badge/TypeScript-5-3178C6?style=flat-square&logo=typescript)
![Tailwind CSS](https://img.shields.io/badge/Tailwind_CSS-4-38B2AC?style=flat-square&logo=tailwind-css)
![Framer Motion](https://img.shields.io/badge/Framer_Motion-11-FF0050?style=flat-square&logo=framer)
![Vitest](https://img.shields.io/badge/Vitest-2-6E9F18?style=flat-square&logo=vitest)
![Zod](https://img.shields.io/badge/Zod-3-3068B7?style=flat-square)

## Features

- **Full CRUD Operations**: Create, Read, Update, and Delete posts
- **Search & Pagination**: Client-side filtering and paginated results
- **Responsive Design**: Mobile-first approach with adaptive layouts
- **Smooth Animations**: Framer Motion for delightful interactions
- **Toast Notifications**: User-friendly success/error messages
- **Form Validation**: Client-side validation with helpful error messages
- **Environment Variables**: Type-safe env management with Zod validation
- **Accessibility**: Semantic HTML, ARIA labels, and keyboard navigation
- **Dark Mode Support**: Automatic theme detection based on system preferences
- **Comprehensive Testing**: Unit tests with Vitest + Testing Library

## Tech Stack

| Technology | Purpose |
|------------|---------|
| Next.js 16 | React framework with App Router |
| React 19 | UI library |
| TypeScript | Type safety |
| Tailwind CSS 4 | Utility-first styling |
| Framer Motion | Animations and transitions |
| Zod | Environment variable validation |
| Vitest | Unit testing |
| Testing Library | Component testing |
| JSONPlaceholder | Mock REST API |

## Project Structure (Atomic Design)

```
├── app/                          # Next.js App Router
│   ├── layout.tsx               # Root layout with providers
│   ├── page.tsx                 # Home (redirects to /posts)
│   ├── providers.tsx            # Client-side providers wrapper
│   ├── globals.css              # Global styles & CSS variables
│   └── posts/                   # Posts routes
│       ├── page.tsx             # Posts listing
│       ├── new/page.tsx         # Create new post
│       └── [id]/
│           ├── page.tsx         # Post detail
│           ├── edit/page.tsx    # Edit post
│           └── not-found.tsx    # 404 for posts
│
├── components/                   # UI Components (Atomic Design)
│   ├── atoms/                   # Basic building blocks
│   ├── molecules/               # Composed combinations
│   ├── organisms/               # Complex UI sections
│   └── templates/               # Page layouts
│
├── config/                       # Configuration
│   ├── env.ts                   # Server environment validation
│   ├── client-env.ts            # Client environment validation
│   ├── constants.ts             # App constants
│   └── index.ts                 # Exports
│
├── context/                      # React Context providers
├── hooks/                        # Custom React hooks
├── lib/api/                      # API layer
├── types/                        # TypeScript definitions
│
└── __tests__/                    # Test files
    ├── components/              # Component tests
    ├── hooks/                   # Hook tests
    └── lib/                     # Library tests
```

## Getting Started

### Prerequisites

- **Node.js** >= 18.17.0
- **pnpm** >= 8.0 (recommended) or npm/yarn

### Installation

1. **Clone the repository**
   ```bash
   git clone <repository-url>
   cd ui-epayco-challenge
   ```

2. **Install dependencies**
   ```bash
   pnpm install
   ```

3. **Set up environment variables**
   ```bash
   cp .env.example .env.local
   ```

4. **Run development server**
   ```bash
   pnpm dev
   ```

5. **Open in browser**
   
   Navigate to [http://localhost:3000](http://localhost:3000)

### Production Build

```bash
pnpm build
pnpm start
```

## Environment Variables

This project uses a type-safe environment variable system with Zod validation.

### Configuration Files

| File | Purpose |
|------|---------|
| `.env.local` | Local development variables (not committed) |
| `.env.example` | Template with all available variables |
| `config/env.ts` | Server-side validation schema |
| `config/client-env.ts` | Client-side validation schema |
| `config/constants.ts` | Exports validated variables |

### Available Variables

#### Client Variables (NEXT_PUBLIC_*)

These variables are available in both server and client components.

| Variable | Type | Default | Description |
|----------|------|---------|-------------|
| `NEXT_PUBLIC_API_BASE_URL` | string (URL) | `https://jsonplaceholder.typicode.com` | Base URL for API requests |
| `NEXT_PUBLIC_APP_NAME` | string | `PostsApp` | Application display name |
| `NEXT_PUBLIC_POSTS_PER_PAGE` | number | `9` | Items per page in listings |
| `NEXT_PUBLIC_TOAST_DURATION` | number | `4000` | Toast notification duration (ms) |
| `NEXT_PUBLIC_API_TIMEOUT` | number | `10000` | API request timeout (ms) |
| `NEXT_PUBLIC_ENABLE_ANIMATIONS` | boolean | `true` | Enable/disable animations |

#### Server Variables

These variables are only available in server components and API routes.

| Variable | Type | Default | Description |
|----------|------|---------|-------------|
| `APP_ENV` | enum | `local` | Environment (`local`, `development`, `staging`, `production`) |
| `NODE_ENV` | enum | `development` | Node environment |

### Example .env.local File

```env
# API Configuration
NEXT_PUBLIC_API_BASE_URL="https://jsonplaceholder.typicode.com"
NEXT_PUBLIC_API_TIMEOUT="10000"

# Application Settings
NEXT_PUBLIC_APP_NAME="PostsApp"
NEXT_PUBLIC_POSTS_PER_PAGE="9"
NEXT_PUBLIC_TOAST_DURATION="4000"
NEXT_PUBLIC_ENABLE_ANIMATIONS="true"

# Server-only Variables
APP_ENV="local"
```

### How Validation Works

1. **At Build Time**: Zod validates all environment variables when the app starts
2. **Type Safety**: All variables are typed and exported through `config/constants.ts`
3. **Default Values**: Missing variables fall back to sensible defaults
4. **Error Reporting**: Clear error messages if validation fails

### Adding New Environment Variables

1. **Add to `.env.local`**:
   ```env
   NEXT_PUBLIC_MY_VARIABLE="value"
   ```

2. **Update the schema in `config/env.ts`**:
   ```typescript
   const envSchema = z.object({
     // ... existing variables
     NEXT_PUBLIC_MY_VARIABLE: z.string().default('default-value'),
   })
   ```

3. **Update validation in `validateEnv()`**:
   ```typescript
   NEXT_PUBLIC_MY_VARIABLE: process.env.NEXT_PUBLIC_MY_VARIABLE,
   ```

4. **Export from `config/constants.ts`**:
   ```typescript
   export const MY_VARIABLE = env.NEXT_PUBLIC_MY_VARIABLE
   ```

5. **For client variables**, also update `config/client-env.ts`

### Best Practices

1. **Never commit `.env.local`** - Add it to `.gitignore`
2. **Use `NEXT_PUBLIC_` prefix** for client-accessible variables
3. **Define sensible defaults** in Zod schemas
4. **Validate at startup** to catch configuration errors early
5. **Use typed exports** from `config/constants.ts`
6. **Document all variables** in this README and `.env.example`

## Available Scripts

| Script | Description |
|--------|-------------|
| `pnpm dev` | Start development server |
| `pnpm build` | Create production build |
| `pnpm start` | Start production server |
| `pnpm lint` | Run ESLint |
| `pnpm test` | Run tests in watch mode |
| `pnpm test:run` | Run tests once |
| `pnpm test:coverage` | Run tests with coverage |

## Running Tests

```bash
# Run all tests in watch mode
pnpm test

# Run all tests once
pnpm test:run

# Run tests with coverage report
pnpm test:coverage
```

## Application Routes

| Route | Description |
|-------|-------------|
| `/` | Redirects to `/posts` |
| `/posts` | Posts listing with search and pagination |
| `/posts/new` | Create a new post |
| `/posts/[id]` | View post details |
| `/posts/[id]/edit` | Edit an existing post |

## CRUD Implementation

### API Integration

The app uses [JSONPlaceholder](https://jsonplaceholder.typicode.com/) as a mock REST API:

- **GET** `/posts` - Fetch all posts
- **GET** `/posts/:id` - Fetch single post
- **POST** `/posts` - Create new post
- **PUT** `/posts/:id` - Update post
- **DELETE** `/posts/:id` - Delete post

> **Note**: JSONPlaceholder doesn't persist data. The application simulates persistence using React Context to maintain state between operations.

### State Management

- **PostsContext**: Manages posts data and provides CRUD operations
- **ToastContext**: Handles notification display
- **Local state simulation**: New/updated posts are stored in context

## Design Features

### UI/UX

- Modern gradient-based color scheme
- Glass morphism effects on header
- Smooth micro-interactions with Framer Motion
- Responsive cards with hover effects
- Clear visual feedback for all actions

### Animations

- Page transitions with fade and slide effects
- Card hover animations
- Button press feedback
- Toast notifications with spring animations
- Loading spinners with continuous rotation

## Contributing

1. Fork the repository
2. Create a feature branch (`git checkout -b feature/amazing-feature`)
3. Commit your changes (`git commit -m 'Add amazing feature'`)
4. Push to the branch (`git push origin feature/amazing-feature`)
5. Open a Pull Request

## License

This project is open source and available under the [MIT License](LICENSE).
