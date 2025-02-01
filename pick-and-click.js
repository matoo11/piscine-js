export function pick() {
    const svg = document.createElement('div');
    svg.setAttribute('height', window.innerHeight);
    svg.setAttribute('width', window.innerWidth);

    const linex = document.createElement('div');
    linex.id = 'axisY';
    linex.style.width = '1px';
    linex.style.height = '100%';
    linex.style.backgroundColor = 'white';

    const liney = document.createElement('div');
    liney.id = 'axisX';
    liney.style.width = '100%';
    liney.style.height = '1px';
    liney.style.backgroundColor = 'white';

    svg.appendChild(liney);
    svg.appendChild(linex);
    document.body.appendChild(svg);

    document.addEventListener("mousemove", e => {
        const x = e.clientX;
        const y = e.clientY;

        document.body.style.background = `rgb(${x}, ${y}, 0)`;

        updateText('hue', `hue<br>${x}`, e.clientX + 10, e.clientY - 30);
        updateText('hsl', `hsl(${x}, 50%, ${y}%)`, e.clientX + 10, e.clientY);
        updateText('luminosity', `${y}<br>luminosity`, e.clientX + 10, e.clientY + 30);

        linex.style.left = `${e.clientX}px`;
        liney.style.top = `${e.clientY}px`;
    });

    document.addEventListener("click", e => {
        const val = document.querySelector('.hsl').innerHTML;
        copyToClipboard(val);
    });
}

function updateText(className, text, x, y) {
    let element = document.querySelector(`.${className}`);
    if (!element) {
        element = document.createElement("div");
        element.className = className;
        document.body.appendChild(element);
    }
    element.innerHTML = text;
    element.style.position = 'absolute';
    element.style.left = `${x}px`;
    element.style.top = `${y}px`;
}

function copyToClipboard(text) {
    const input = document.createElement('input');
    input.value = text;
    document.body.appendChild(input);
    input.select();
    document.execCommand('copy');
    document.body.removeChild(input);
}