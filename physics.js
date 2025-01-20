function getAcceleration(data) {
    if ('Δv' in data && 'Δt' in data) {
        return data.Δv / data.Δt;
    }
    if ('f' in data && 'm' in data) {
        return data.f / data.m;
    }
    if ('d' in data && 't' in data) {
        return (data.d * 2) / ((data.t) * (data.t));
    }
    return "impossible";
}
