function get(src, path) {
    const keys = path.split('.'); 
    let value = src; 
    for (let i = 0; i < keys.length; i++) {
        const key = keys[i]; 
        if (value && typeof value === 'object' && key in value) {
            value = value[key]; 
        } else {
            return undefined; 
        }
    }
    return value; 
}
