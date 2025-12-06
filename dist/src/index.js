"use strict";
var __importDefault = (this && this.__importDefault) || function (mod) {
    return (mod && mod.__esModule) ? mod : { "default": mod };
};
Object.defineProperty(exports, "__esModule", { value: true });
const env_1 = __importDefault(require("./config/env"));
const db_1 = __importDefault(require("./config/db"));
const app_1 = __importDefault(require("./app"));
new db_1.default();
app_1.default.listen(env_1.default.PORT, () => console.log('Server started on port', env_1.default.PORT));
