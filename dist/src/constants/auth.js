"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
exports.REFRESH_TOKEN_COOKIE_OPTIONS = exports.COOKIE_NAMES = void 0;
const COOKIE_NAMES = {
    ACCESS_TOKEN: '__at',
    REFRESH_TOKEN: '__rt',
};
exports.COOKIE_NAMES = COOKIE_NAMES;
const REFRESH_TOKEN_COOKIE_OPTIONS = {
    httpOnly: true,
    secure: false,
    maxAge: 30 * 24 * 60 * 60 * 1000,
    path: '/',
    sameSite: 'lax',
};
exports.REFRESH_TOKEN_COOKIE_OPTIONS = REFRESH_TOKEN_COOKIE_OPTIONS;
