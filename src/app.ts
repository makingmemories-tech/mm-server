import express from 'express';
import { catchAllErrors } from './utils/error';
import Routes from './routes/index';
import cors from 'cors';
import cookieParser from 'cookie-parser';

const app = express();

app.use(cors({
    origin: [
        'http://localhost:3000',
        'https://mm-client-theta.vercel.app',
        'https://www.makingmemorieslive.com',
        'https://makingmemorieslive.com',
        'http://localhost:5173',
        'https://mm-admin-panel-one.vercel.app',
        'https://mm-client.tripat3k2.workers.dev'
    ],
    credentials: true,
}));
app.use(express.urlencoded({ extended: false }));
app.use((req, res, next) => {
    const rawBodyPaths = ['/api/v1/webhook/razorpay'];
    if (rawBodyPaths.includes(req.path)) {
        return express.raw({ type: 'application/json' })(req, res, next);
    }
    return express.json()(req, res, next);
});
app.use(cookieParser());
app.use(Routes);
app.use(catchAllErrors);

export default app;