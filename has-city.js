function hasCity(country, cities) {
    return function (city) {
        if (cities.includes(city)) {
            return `<${city}> is a city from <${country}>`;
        } else {
            return `<${city}> is not a city from <${country}>`;
        }
    };
}
// const test = hasCity("Bahrain", ["nuwaidrat", "sitra", "manama", ]);
// console.log(test("nuwaidrat"));    
// console.log(test("jaffar ba7la"));    

