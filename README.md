# Express TypeScript Starter Kit

A modern Express.js starter kit with TypeScript, featuring best practices and essential middleware.

## Features

- ✅ **TypeScript** - Type-safe development
- ✅ **Express.js** - Fast, minimalist web framework
- ✅ **Security** - Helmet.js for secure HTTP headers
- ✅ **CORS** - Cross-Origin Resource Sharing enabled
- ✅ **Logging** - Morgan for HTTP request logging
- ✅ **Error Handling** - Centralized error handling middleware
- ✅ **Hot Reload** - Nodemon for development
- ✅ **Linting** - ESLint with TypeScript support
- ✅ **Environment Variables** - dotenv configuration

## Project Structure

```
express-starter-kit/
├── src/
│   ├── middleware/
│   │   └── errorHandler.ts
│   ├── routes/
│   │   ├── index.ts
│   │   └── example.routes.ts
│   ├── types/
│   │   └── index.ts
│   └── index.ts
├── dist/                  # Compiled JavaScript (generated)
├── .env.example          # Environment variables template
├── .eslintrc.json        # ESLint configuration
├── .gitignore
├── package.json
├── tsconfig.json         # TypeScript configuration
└── README.md
```

## Getting Started

### Prerequisites

- Node.js (v16 or higher)
- npm or yarn

### Installation

1. Clone the repository or use this starter kit
2. Install dependencies:

```bash
npm install
```

3. Create a `.env` file from the example:

```bash
cp .env.example .env
```

4. Update the `.env` file with your configuration:

```env
PORT=3000
NODE_ENV=development
```

### Development

Run the development server with hot reload:

```bash
npm run dev
```

The server will start at `http://localhost:3000`

### Production

Build the TypeScript code:

```bash
npm run build
```

Start the production server:

```bash
npm start
```

### Linting

Run ESLint:

```bash
npm run lint
```

Fix linting issues automatically:

```bash
npm run lint:fix
```

## API Endpoints

### Health Check

```
GET /health
```

Returns server status and timestamp.

### API Routes

- `GET /api` - API welcome message
- `GET /api/example` - Example GET endpoint
- `POST /api/example` - Example POST endpoint
- `GET /api/example/:id` - Example GET by ID endpoint

## Scripts

| Script | Description |
|--------|-------------|
| `npm run dev` | Start development server with hot reload |
| `npm run build` | Build TypeScript to JavaScript |
| `npm start` | Start production server |
| `npm run lint` | Run ESLint |
| `npm run lint:fix` | Fix ESLint issues automatically |

## Configuration

### TypeScript

TypeScript configuration is in `tsconfig.json`. Key settings:

- Target: ES2020
- Module: CommonJS
- Strict mode enabled
- Source maps enabled

### ESLint

ESLint is configured for TypeScript in `.eslintrc.json` with recommended rules.

## Adding New Routes

1. Create a new route file in `src/routes/`:

```typescript
// src/routes/user.routes.ts
import { Router } from 'express';

const router = Router();

router.get('/', (req, res) => {
  res.json({ message: 'User routes' });
});

export default router;
```

2. Register the route in `src/routes/index.ts`:

```typescript
import userRoutes from './user.routes';

router.use('/users', userRoutes);
```

## Environment Variables

| Variable | Description | Default |
|----------|-------------|---------|
| PORT | Server port | 3000 |
| NODE_ENV | Environment (development/production) | development |

## License

MIT

## Contributing

Feel free to submit issues and pull requests!
