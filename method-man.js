function words(string) {
    return string.split(" ");
}
function sentence(arr) {
    const str = arr.join(" ");
    return str;
}
function yell(str) {
    return str.toUpperCase();
}
function whisper(str) {
    return ('*'+str.toLowerCase()+'*');
}
function capitalize(str){
    return str[0].toUpperCase() + str.slice(1);
}