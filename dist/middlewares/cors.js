"use strict";
var __importDefault = (this && this.__importDefault) || function (mod) {
    return (mod && mod.__esModule) ? mod : { "default": mod };
};
Object.defineProperty(exports, "__esModule", { value: true });
exports.corsOptions = void 0;
const cors_1 = __importDefault(require("cors"));
exports.corsOptions = {
    origin: process.env.CORS_ORIGIN || "http://localhost:3001",
    credentials: true,
    optionsSuccessStatus: 200,
};
exports.default = (0, cors_1.default)(exports.corsOptions);
//# sourceMappingURL=cors.js.map