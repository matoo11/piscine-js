export function getArchitects() {
    return [
        document.querySelectorAll("a"), 
        document.querySelectorAll("span"), 
    ];
}
export function getClassical() {
    return [
        document.querySelectorAll("a.classical"),
        document.querySelectorAll("a:not(.classical)"),
    ];
}
export function getActive() {
    return [
        document.querySelectorAll("a.classical.active"),
        document.querySelectorAll("a.classical:not(.active)"),
    ];
}
export function getBonannoPisano() {
    return [document.getElementById("BonannoPisano"),document.querySelectorAll("a.classical.active"),];
}