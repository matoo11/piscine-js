function getAcceleration(data) {
    if ('Δv' in obj && 'Δt' in obj) {
        return obj.Δv / obj.Δt;
    }
    if ('f' in obj && 'm' in obj) {
        return obj.f / obj.m;
    }
    if ('d' in obj && 't' in obj) {
        return (obj.d * 2) / ((obj.t) * (obj.t));
    }
    return "impossible";
}