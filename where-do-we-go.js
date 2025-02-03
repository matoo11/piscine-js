import { location } from './data.js';
export function discover() {
    location.forEach(destination => {
        const box = document.createElement("section");
        const photoUrl = `./images/${destination.name.split(',')[0].toLowerCase().split(' ').join('-')}.jpg`;
        box.style.backgroundImage = `url(${photoUrl})`;
        box.style.backgroundSize = "100%";
        box.className = "spot";

        const destination = document.createElement('a');
        destination.innerHTML = `${destination.name} ${destination.coordinates}`;
        destination.style.color = destination.color;

        box.appendChild(destination);
        document.body.appendChild(box);
    });

    const final = location[2].name.split(',')[0].toLowerCase().split(' ').join('-');
    console.log(final);
}
