interface OverloadUnion {
    (arg: string): Promise<boolean>;
    (arg: string, callback: (error: Error | null, result: boolean) => void): void;
}
declare let overloadInterface: OverloadUnion;
declare let overloadInline: ((arg: string) => Promise<boolean>) | ((arg: string, callback: (error: Error | null, result: boolean) => void) => void);
export declare class C {
    classMethodInterface(...args: Parameters<typeof overloadInterface>): void;
    classMethodInline(...args: Parameters<typeof overloadInline>): void;
    classFieldFunctionInterface: (arg: string, callback: (error: Error | null, result: boolean) => void) => void;
    classFieldFunctionInline: (...args: Parameters<typeof overloadInline>) => void;
    classFieldArrowInterface: (arg: string, callback: (error: Error | null, result: boolean) => void) => void;
    classFieldArrowInline: (...args: Parameters<typeof overloadInline>) => void;
}
export declare function FunctionInterface(...args: Parameters<typeof overloadInterface>): void;
export declare function FunctionInline(...args: Parameters<typeof overloadInterface>): void;
export declare const FunctionAssignInterface: (arg: string, callback: (error: Error | null, result: boolean) => void) => void;
export declare const FunctionAssignInline: (...args: Parameters<typeof overloadInline>) => void;
export declare const ArrowInterface: (arg: string, callback: (error: Error | null, result: boolean) => void) => void;
export declare const ArrowInline: (...args: Parameters<typeof overloadInline>) => void;
export {};
//# sourceMappingURL=main.d.ts.map