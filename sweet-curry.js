function mult2(x) {
    return function (y) {
        return x * y;
    };
}
function add3(x) {
    return function (y) {
        return function (z) {
            return x + y + z;
        };
    };
}
function sub4(x) {
    return function (y) {
        return function (z) {
            return function (i) {
                return x - y - z - i;
            };
        };
    };
}
