const is = {
    num: (n) => typeof n === "number",
    nan: (n) => Number.isNaN(n),
    str: (n) => typeof n === "string",
    bool: (n) => typeof n === "boolean",
    undef: (n) => typeof n === "undefined",
    def: (n) => !is.undef(n),
    arr: (n) => Array.isArray(n),
    obj: (n) => typeof n === "object" && !is.fun(n) && !is.arr(n) && n !== null,
    fun: (n) => typeof n === "function",
    truthy: (n) => !!n,
    falsy: (n) => !n
};