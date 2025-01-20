function dogYears(planet, age) {
    const Periods = {
      earth: 1.0,
      mercury: 0.2408467,
      venus: 0.61519726,
      mars: 1.8808158,
      jupiter: 11.862615,
      saturn: 29.447498,
      uranus: 84.016846,
      neptune: 164.79132,
    };
    const earthys = 31557600;
    const ageInY = age / earthys;
    const agrinplanet = ageInY / Periods[planet];
    const y = agrinplanet * 7;
    const roundedAge = y.toFixed(2);
    const finalAge = parseFloat(roundedAge);
  }
  