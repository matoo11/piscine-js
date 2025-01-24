function ionOut(str) {
    return (str.match(/\b(\w+t)ion\b/g) || []).map(word => word.slice(0, -3));
}
