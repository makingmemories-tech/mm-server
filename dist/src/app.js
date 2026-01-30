"use strict";
var __importDefault = (this && this.__importDefault) || function (mod) {
    return (mod && mod.__esModule) ? mod : { "default": mod };
};
Object.defineProperty(exports, "__esModule", { value: true });
const express_1 = __importDefault(require("express"));
const error_1 = require("./utils/error");
const index_1 = __importDefault(require("./routes/index"));
const cors_1 = __importDefault(require("cors"));
const cookie_parser_1 = __importDefault(require("cookie-parser"));
const app = (0, express_1.default)();
app.use((0, cors_1.default)({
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
app.use(express_1.default.urlencoded({ extended: false }));
app.use((req, res, next) => {
    const rawBodyPaths = ['/api/v1/webhook/razorpay'];
    if (rawBodyPaths.includes(req.path)) {
        return express_1.default.raw({ type: 'application/json' })(req, res, next);
    }
    return express_1.default.json()(req, res, next);
});
app.use((0, cookie_parser_1.default)());
app.use(index_1.default);
app.use(error_1.catchAllErrors);
exports.default = app;
