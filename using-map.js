function citiesOnly(obj) {
    return obj.map(item => item.city.trim());
}

function upperCasingStates(states) {
    return states.map((state) =>
        state.split(" ").map((word) => word.charAt(0).toUpperCase() + word.slice(1)).join(" "));
}

function fahrenheitToCelsius(obj) {
    return obj.map(item => ((parseFloat(item.temperature.trim()) - 32) * 5 / 9).toFixed(2) + '°C');
}

function trimTemp(obj) {
    let final = [];
    for (let i = 0; i < obj.length; i++) {
        let item = {};
        item.city = obj[i].city;
        item.temperature = obj[i].temperature.trim().replace(/\s+/g, '');
        final.push(item);
    }
    return final;
}

function tempForecasts(obj) {
    return obj.map(function (item) {
        const celsius = ((parseFloat(item.temperature.trim()) - 32) * 5 / 9).toFixed(2);
        return `${celsius}°Celsius in ${item.city}, ${item.state[0].toUpperCase() + item.state.slice(1)}`;
    });
}
