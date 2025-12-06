"use strict";
var __importDefault = (this && this.__importDefault) || function (mod) {
    return (mod && mod.__esModule) ? mod : { "default": mod };
};
Object.defineProperty(exports, "__esModule", { value: true });
const mongoose_1 = require("mongoose");
const env_1 = __importDefault(require("./env"));
const databaseUri = env_1.default.DB_URL || '';
const databaseName = env_1.default.DB_NAME;
class Database {
    constructor() {
        this.isConnected = false;
        this.setup();
    }
    setup() {
        (0, mongoose_1.connect)(databaseUri, {
            dbName: databaseName
        });
        mongoose_1.connection.on("connected", this.onConnect);
        mongoose_1.connection.on("reconnected", this.onReconnect);
        mongoose_1.connection.on("disconnected", this.onDisconnect);
        mongoose_1.connection.on("error", this.onError);
    }
    onConnect() {
        this.isConnected = true;
        console.log("Connected to database");
    }
    onReconnect() {
        this.isConnected = true;
        console.log("Reconnected to database");
    }
    onDisconnect() {
        this.isConnected = false;
        console.log("Disconnected from database");
    }
    onError() {
        this.isConnected = false;
        console.log("Error occured at database");
    }
}
exports.default = Database;
