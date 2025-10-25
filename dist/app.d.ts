import { Application } from "express";
declare global {
    interface BigInt {
        toJSON(): string;
    }
}
declare const app: Application;
export default app;
//# sourceMappingURL=app.d.ts.map