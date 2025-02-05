function replica(final, ...alldata) {
    alldata.forEach(dta => {
        if (typeof dta !== 'object' || dta === null) return;
        
        const arr = [{ res: final, values: dta }];
        
        while (arr.length) {
            const { res, values } = arr.pop();
            
            Object.keys(values).forEach(k => {
                const data = values[k];

                if (Array.isArray(data) || Array.isArray(res[k])) {
                    res[k] = Array.isArray(data) ? [...data] : data;
                } else if (data instanceof RegExp) {
                    res[k] = new RegExp(data);
                } else if (typeof data === 'function') {
                    res[k] = data;
                } else if (typeof data === 'object' && data !== null) {
                    if (!res[k] || typeof res[k] !== 'object') {
                        res[k] = {};
                    }
                    arr.push({ res: res[k], values: data });
                } else {
                    res[k] = data;
                }
            });
        }
    });
    return final;
}
