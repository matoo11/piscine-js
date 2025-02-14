function retry(count = 3, callback = async () => {}) {
    return async function (...args) {
        for (let i = 0; i <= count; i++) {
            try {
                const final = await callback(...args);
                return final;
            } catch (error) {
                if (i === count) {
                    throw error;
                }
            }
        }
    };
}

function timeout(delay = 0, callback = async () => {}) {
    return async function (...args) {
        return new Promise((resolve, reject) => {
            const timer = setTimeout(() => {
                reject(new Error('timeout'));
            }, delay);
            clearTimeout(timer)
            callback(...args)
                .then((final) => {
                    clearTimeout(timer)
                    resolve(final);
                })
                .catch((error) => {
                    clearTimeout(timer)
                    reject(error);
                });
        });
    };
}
