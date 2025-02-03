import { location } from './data.js';

export function explore() {
    location.forEach(place => {
        const box = document.createElement("box");
        const formattedName = place.name.split(',')[0].toLowerCase().split(' ').join('-');
        box.style.backgroundImage = `url(./images/${formattedName}.jpg)`;
        box.style.backgroundSize = "100%";
        box.classList.add("location");

        const link = document.createElement('a');
        link.innerHTML = `${place.name} ${place.coordinates}`;
        link.style.color = place.color;

        box.appendChild(link);
        document.body.appendChild(box);
    });
    const final = location[2].name.split(',')[0].toLowerCase().split(' ').join('-');
    console.log(final);
}
