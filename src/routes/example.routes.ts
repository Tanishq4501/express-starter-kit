import { Router, Request, Response } from 'express';

const router = Router();

// GET /api/example
router.get('/', (_req: Request, res: Response) => {
    res.json({
        status: 'success',
        message: 'Example GET endpoint',
        data: {
            items: ['item1', 'item2', 'item3'],
        },
    });
});

// POST /api/example
router.post('/', (req: Request, res: Response) => {
    const { name, description } = req.body;

    res.status(201).json({
        status: 'success',
        message: 'Example POST endpoint',
        data: {
            name,
            description,
            createdAt: new Date().toISOString(),
        },
    });
});

// GET /api/example/:id
router.get('/:id', (req: Request, res: Response) => {
    const { id } = req.params;

    res.json({
        status: 'success',
        message: 'Example GET by ID endpoint',
        data: {
            id,
            name: `Example item ${id}`,
        },
    });
});

export default router;
