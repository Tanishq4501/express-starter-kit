// Common types and interfaces

export interface ApiResponse<T = any> {
    status: 'success' | 'error';
    message: string;
    data?: T;
}

export interface User {
    id: string;
    name: string;
    email: string;
    createdAt: Date;
}

// Add more shared types as needed
