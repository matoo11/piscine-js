function citiesOnly(obj) {
    return obj.map(item => item.city.trim());
}

function upperCasingStates(states) {
    return states.map((state) =>
        state.split(" ").map((word) => word.charAt(0).toUpperCase() + word.slice(1)).join(" "));
}

function fahrenheitToCelsius(obj) {
    return obj.map(item => `${Math.round((parseFloat(item.temperature.trim()) - 32) * 5 / 9)}°C`);
}

function trimTemp(obj) {
    return obj.map(item => ({
        city: item.city,
        temperature: item.temperature.trim().replace(/\s+/g, '')
    }));
}

function tempForecasts(obj) {
    return obj.map(item => {
        const celsius = Math.round((parseFloat(item.temperature.trim()) - 32) * 5 / 9);
        const state = item.state.split(" ").map(word => word.charAt(0).toUpperCase() + word.slice(1)).join(" ");
        return `${celsius}°Celsius in ${item.city}, ${state}`;
    });
}