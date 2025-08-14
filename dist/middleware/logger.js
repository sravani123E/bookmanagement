"use strict";
var __importDefault = (this && this.__importDefault) || function (mod) {
    return (mod && mod.__esModule) ? mod : { "default": mod };
};
Object.defineProperty(exports, "__esModule", { value: true });
exports.setupLogger = void 0;
const morgan_1 = __importDefault(require("morgan"));
const setupLogger = (app) => {
    const format = process.env.NODE_ENV === 'production'
        ? 'combined'
        : 'dev';
    app.use((0, morgan_1.default)(format));
};
exports.setupLogger = setupLogger;
