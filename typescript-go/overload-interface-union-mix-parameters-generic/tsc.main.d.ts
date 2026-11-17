interface OverloadUnion {
    (arg: string): Promise<boolean>;
    (arg: string, callback: (error: Error | null, result: boolean) => void): void;
}
declare let overloadInterface: OverloadUnion;
declare let overloadInline: ((arg: string) => Promise<boolean>) | ((arg: string, callback: (error: Error | null, result: boolean) => void) => void);
export declare class C {
    classMethodInterface(...args: Parameters<typeof overloadInterface>): void;
    classMethodInline(...args: Parameters<typeof overloadInline>): void;
    classFieldFunctionInterface: (...args: Parameters<typeof overloadInterface>) => void;
    classFieldFunctionInline: (...args: Parameters<typeof overloadInline>) => void;
    classFieldArrowInterface: (...args: Parameters<typeof overloadInterface>) => void;
    classFieldArrowInline: (...args: Parameters<typeof overloadInline>) => void;
}
export declare function FunctionInterface(...args: Parameters<typeof overloadInterface>): void;
export declare function FunctionInline(...args: Parameters<typeof overloadInterface>): void;
export declare const FunctionAssignInterface: (...args: Parameters<typeof overloadInterface>) => void;
export declare const FunctionAssignInline: (...args: Parameters<typeof overloadInline>) => void;
export declare const ArrowInterface: (...args: Parameters<typeof overloadInterface>) => void;
export declare const ArrowInline: (...args: Parameters<typeof overloadInline>) => void;
export {};
//# sourceMappingURL=main.d.ts.map