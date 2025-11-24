import { Router } from 'express';
import exampleRoutes from './example.routes';

const router = Router();

// Register route modules
router.use('/example', exampleRoutes);

// Default API route
router.get('/', (_req, res) => {
    res.json({
        status: 'success',
        message: 'Welcome to Express TypeScript API',
        version: '1.0.0',
    });
});

export default router;
