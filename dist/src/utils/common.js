"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
exports.moveDeletedToBack = void 0;
const moveDeletedToBack = (arr = []) => {
    const active = [];
    const deleted = [];
    for (const item of arr) {
        if (item.isDeleted) {
            deleted.push(item);
        }
        else {
            active.push(item);
        }
    }
    return active.concat(deleted);
};
exports.moveDeletedToBack = moveDeletedToBack;
