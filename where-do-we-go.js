import { places } from './where-do-we-go.data.js';

export function explore() {
    places.sort((a, b) => {
        const latA = parseFloat(a.coordinates.split("°")[0].replace(/[^\d.-]/g, ''));
        const latB = parseFloat(b.coordinates.split("°")[0].replace(/[^\d.-]/g, ''));
        return latB - latA;
    });

    places.forEach(place => {
        const section = document.createElement("section");
        const placeName = place.name.split(',')[0].toLowerCase().split(' ').join('-').replace(/[^a-z0-9\-]/g, '');
        section.style.backgroundImage = `url(./where-do-we-go_images/${placeName}.jpg)`;
        section.style.backgroundSize = "cover";

        const link = document.createElement('a');
        link.classList.add("location");
        link.innerHTML = `${place.name}\n${place.coordinates}`;
        link.style.color = place.color;
        link.href = `https://www.google.com/maps?q=${place.coordinates}`;
        link.target = "_blank";

        section.appendChild(link);
        document.body.appendChild(section);
    });

    let prevScroll = 0;

    window.addEventListener('scroll', () => {
        const sections = document.querySelectorAll('section');
        let visibleSection;
        sections.forEach((section, index) => {
            const rect = section.getBoundingClientRect();
            if (rect.top <= window.innerHeight / 2 && rect.bottom >= window.innerHeight / 2) {
                visibleSection = section;
                updateLocation(index);
            }
        });

        if (visibleSection) {
            const compass = document.querySelector('.direction');
            if (!compass) {
                const compassDiv = document.createElement('div');
                compassDiv.classList.add('direction');
                document.body.appendChild(compassDiv);
            }

            let direction = (window.scrollY > prevScroll) ? 'S' : 'N';
            document.querySelector('.direction').innerText = direction;
            prevScroll = window.scrollY;
        }
    });

    function updateLocation(index) {
        const link = document.querySelectorAll('.location')[index];
        const compass = document.querySelector('.direction');
        link.innerHTML = `${places[index].name}\n${places[index].coordinates}`;
        link.style.color = places[index].color;
        compass.innerText = window.scrollY > prevScroll ? 'S' : 'N';
    }
}
