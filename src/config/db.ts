import { connect, connection } from "mongoose";
import Env from "./env";

const databaseUri = Env.DB_URL || '';
const databaseName = Env.DB_NAME;

class Database {
    isConnected: boolean = false;

    constructor() {
        this.setup();
    }

    private setup() {
        connect(databaseUri, {
            dbName: databaseName
        });
        connection.on("connected", this.onConnect);
        connection.on("reconnected", this.onReconnect);
        connection.on("disconnected", this.onDisconnect);
        connection.on("error", this.onError);
    }

    private onConnect() {
        this.isConnected = true;
        console.log("Connected to database");
    }

    private onReconnect() {
        this.isConnected = true;
        console.log("Reconnected to database");
    }

    private onDisconnect() {
        this.isConnected = false;
        console.log("Disconnected from database");
    }

    private onError() {
        this.isConnected = false;
        console.log("Error occured at database");
    }
}

export default Database;