function foo(arg1: string, arg2: number, arg3: boolean) {}

const funcMap = {
    foo,

    bar(arg1: string, arg2: number, arg3: boolean) {},
};

export default funcMap;

export const { bar } = funcMap;
