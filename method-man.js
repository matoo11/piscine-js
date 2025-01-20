function words(str) {
    return str.split(" ");
}
function sentence(str) {
    const str = str.join(" ");
    return str;
}
function yell(str) {
    return str.toUpperCase();
}
function whisper(str) {
    return ('*' + str.toLowerCase() + '*');
}
function capitalize(str) {
    return str.charAt(0).toUpperCase() + str.slice(1).toLowerCase();
}