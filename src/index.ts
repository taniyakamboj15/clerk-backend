import express from 'express';
import cors from 'cors';
import dotenv from 'dotenv';
import connectDB from './config/db.js';
import { authMiddleware } from './middleware/auth.js';
import { sendResponse, sendError } from './utils/response.js';
import userRoutes from './routes/userRoutes.js';
import protectedRoutes from './routes/protectedRoutes.js';
import { STATUS_CODES } from './constants/index.js';

// Load environment variables
dotenv.config();

// Connect to Database
connectDB();

const app = express();
const PORT = process.env.PORT || 5000;

// Standard Middlewares
app.use(cors());
app.use(express.json());

// Clerk Auth Middleware (Global for auth persistence)
app.use(authMiddleware);

// API Routes
app.use('/api/users', userRoutes);
app.use('/api/protected', protectedRoutes);

// Health check
app.get('/health', (req, res) => {
    sendResponse(res, STATUS_CODES.OK, 'Server is running healthy');
});

// Global Error Handler
app.use((err: any, req: express.Request, res: express.Response, next: express.NextFunction) => {
    console.error('[Global Error Handler]:', err);

    if (err.message === 'Unauthenticated') {
        return sendError(res, STATUS_CODES.UNAUTHORIZED, 'Unauthenticated');
    }

    return sendError(res, err.status || STATUS_CODES.INTERNAL_SERVER_ERROR, err.message || 'Internal Server Error');
});

app.listen(PORT, () => {
    console.log(`🚀 Industry-Level Server running on http://localhost:${PORT}`);
});
