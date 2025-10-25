"use strict";
var __importDefault = (this && this.__importDefault) || function (mod) {
    return (mod && mod.__esModule) ? mod : { "default": mod };
};
Object.defineProperty(exports, "__esModule", { value: true });
const dotenv_1 = __importDefault(require("dotenv"));
const app_1 = __importDefault(require("./app"));
const database_1 = __importDefault(require("./config/database"));
// Cargar variables de entorno
dotenv_1.default.config();
const PORT = process.env.PORT || 3000;
// Iniciar servidor
const server = app_1.default.listen(PORT, () => {
    console.log(`✅ Servidor Node.js corriendo en http://localhost:${PORT}`);
    console.log(`📊 Health check: http://localhost:${PORT}/health`);
    console.log(`📚 API base: http://localhost:${PORT}/api`);
});
// Manejo graceful shutdown
process.on("SIGTERM", async () => {
    console.log("SIGTERM recibido, cerrando servidor...");
    await database_1.default.$disconnect();
    server.close(() => {
        console.log("Servidor cerrado");
        process.exit(0);
    });
});
//# sourceMappingURL=server.js.map