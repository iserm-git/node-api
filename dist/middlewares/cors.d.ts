import cors from "cors";
export declare const corsOptions: {
    origin: string;
    credentials: boolean;
    optionsSuccessStatus: number;
};
declare const _default: (req: cors.CorsRequest, res: {
    statusCode?: number | undefined;
    setHeader(key: string, value: string): any;
    end(): any;
}, next: (err?: any) => any) => void;
export default _default;
//# sourceMappingURL=cors.d.ts.map