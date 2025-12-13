import { CookieOptions } from "express";

const COOKIE_NAMES = {
    ACCESS_TOKEN: '__at',
    REFRESH_TOKEN: '__rt',
};

const REFRESH_TOKEN_COOKIE_OPTIONS: CookieOptions = {
    httpOnly: true,
    secure: false,
    maxAge: 30 * 24 * 60 * 60 * 1000,
    path: '/',
    sameSite: 'lax',
}

export {
    COOKIE_NAMES,
    REFRESH_TOKEN_COOKIE_OPTIONS,
}