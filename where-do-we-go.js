import { places } from "./where-do-we-go.data.js";

var yscroll = window.scrollY;
const link = document.createElement("a");
link.classList.add("location");
document.body.appendChild(link);

document.addEventListener("DOMContentLoaded", () => {
    pickPlace();
});

document.addEventListener("scroll", () => {
    pickPlace();
    yscroll > window.scrollY
        ? (document.querySelector(".direction").innerHTML = "N")
        : (document.querySelector(".direction").innerHTML = "S");
    yscroll = window.scrollY;
});

export function explore() {
    places.sort(sortCoords);
    console.log(places);
    places.forEach((place) => {
        makeSection(place);
    });
    const compass = document.createElement("div");
    compass.classList.add("direction");
    document.body.appendChild(compass);
}

function makeSection(place) {
    let sec = document.createElement("section");
    sec.style.background = `url('./where-do-we-go_images/${
        place.name.toLowerCase().replaceAll(/ /g, "-").split(",")[0]
    }.jpg')`;
    sec.style.backgroundSize = "cover";
    sec.style.backgroundPosition = "center";
    sec.style.backgroundRepeat = "no-repeat";
    sec.style.width = "100%";
    sec.style.height = "100vh";
    document.body.appendChild(sec);
}

function pickPlace() {
    const sheight = window.innerHeight;
    const yscroll = window.scrollY + sheight / 2;
    const sindex = Math.floor(yscroll / sheight);
    const spot = places[sindex];
    link.textContent = `${spot.name}\n${spot.coordinates}`;
    link.href = `https://www.google.com/maps/place/${encodeCoords(spot.coordinates)}/`;
    console.log(
        link.href
            .split("%C2%B0")
            .join("°")
            .split("%22")
            .join('"')
            .split("%20")
            .join(" ")
    );
    link.target = "_blank";
    link.style.color = spot.color;
}

function encodeCoords(coords) {
    return coords
        .replaceAll(" ", "%20")
        .replaceAll("°", "%C2%B0")
        .replaceAll('"', "%22");
}

function sortCoords(a, b) {
    const adir = a.coordinates.split(" ")[0].split('"')[1];
    const bdir = b.coordinates.split(" ")[0].split('"')[1];
    const alat = a.coordinates.split(" ")[0];
    const blat = b.coordinates.split(" ")[0];
    let alatdeg = parseInt(alat.split("°")[0]);
    let alatmin = parseInt(alat.split("°")[1].split("'")[0]);
    let alatsec = parseInt(alat.split("°")[1].split("'")[1].split('"')[0]);
    let blatdeg = parseInt(blat.split("°")[0]);
    let blatmin = parseInt(blat.split("°")[1].split("'")[0]);
    let blatsec = parseInt(blat.split("°")[1].split("'")[1].split('"')[0]);
    if (adir === "S") {
        alatdeg = -alatdeg;
        alatmin = -alatmin;
        alatsec = -alatsec;
    }
    if (bdir === "S") {
        blatdeg = -blatdeg;
        blatmin = -blatmin;
        blatsec = -blatsec;
    }
    if (alatdeg > blatdeg) return -1;
    if (alatdeg < blatdeg) return 1;
    if (alatmin > blatmin) return -1;
    if (alatmin < blatmin) return 1;
    if (alatsec > blatsec) return 1;
    if (alatsec < blatsec) return -1;
    return 0;
}


