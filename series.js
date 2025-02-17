function series(func) {
    return new Promise((resolve, reject) => {
        const results = [];
        let i = 0;
        function next() {
            if (i === func.length) {
                return resolve(results); 
            }
            Promise.resolve(func[i]())
                .then((final) => {
                    results.push(final); 
                    i++; 
                    next();
                })
                .catch(reject);
        }
        next();
    });
}