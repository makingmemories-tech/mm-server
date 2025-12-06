"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
exports.catchAllErrors = void 0;
// eslint-disable-next-line @typescript-eslint/no-unused-vars
const catchAllErrors = (err, req, res, next) => {
    res.status(500).json({
        message: err?.message || 'Internal Server Error',
    });
};
exports.catchAllErrors = catchAllErrors;
