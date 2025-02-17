async function queryServers(server, q) {
    const url = `/${server}?q=${q}`;
    const backup = `/${server}_backup?q=${q}`;

    const main = getJSON(url);
    const alt = getJSON(backup);

    const final = Promise.race([main, alt]);
    return final;
}

async function gougleSearch(q) {
    const timeout = new Promise((resolve) =>setTimeout(() => resolve(new Error('timeout')), 80)
    );
    const web = queryServers('web', q);
    const image = queryServers('image', q);
    const video = queryServers('video', q);
    const result = await Promise.race([Promise.all([web, image, video]), timeout]);
    if (result instanceof Error) {
        throw result;
    }else{
    return { web: result[0], image: result[1], video: result[2] };
}
}