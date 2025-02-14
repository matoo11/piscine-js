async function getJSON(path = '', params = {}) {
    const queryString = Object.entries(params)
        .map(([key, value]) => `${encodeURIComponent(key)}=${encodeURIComponent(value)}`)
        .join('&')
        .replace(/%20/g, '+')
    const url = `${path}?${queryString}`;
    const response = await fetch(url);
    if (!response.ok) {
        throw new Error(`Request failed: ${response.statusText}`);
    }
    const data = await response.json();
    if (data.error) {
        throw new Error(data.error);
    }
    return data.data;
}
