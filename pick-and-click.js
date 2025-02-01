export function pick() {
    const svg = document.createElementNS('http://www.w3.org/2000/svg', 'svg');
    svg.setAttributeNS(null, 'height', window.innerHeight);
    svg.setAttributeNS(null, 'width', window.innerWidth);

    const linex = document.createElementNS('http://www.w3.org/2000/svg', 'line');
    linex.setAttributeNS(null, 'id', 'axisY');
    linex.setAttributeNS(null, 'x1', 0);
    linex.setAttributeNS(null, 'y1', 0);
    linex.setAttributeNS(null, 'x2', 0);
    linex.setAttributeNS(null, 'y2', 0);
    linex.style.stroke = "white";
    linex.style.strokeWidth = 1;

    const liney = document.createElementNS('http://www.w3.org/2000/svg', 'line');
    liney.setAttributeNS(null, 'id', 'axisX');
    liney.setAttributeNS(null, 'x1', 0);
    liney.setAttributeNS(null, 'y1', 0);
    liney.setAttributeNS(null, 'x2', 0);
    liney.setAttributeNS(null, 'y2', 0);
    liney.style.stroke = "white";
    liney.style.strokeWidth = 1;

    svg.appendChild(liney);
    svg.appendChild(linex);
    document.body.appendChild(svg);

    document.addEventListener("mousemove", e => {
        const x = (e.clientX / window.innerWidth) * 360;
        const y = (e.clientY / window.innerHeight) * 100;

        document.body.style.background = `hsl(${x}, 50%, ${y}%)`;

        updateText('hue', `hue<br>${Math.round(x)}`, e.clientX + 10, e.clientY - 30);
        updateText('hsl', `hsl(${Math.round(x)}, 50%, ${Math.round(y)}%)`, e.clientX + 10, e.clientY);
        updateText('luminosity', `${Math.round(y)}<br>luminosity`, e.clientX + 10, e.clientY + 30);

        linex.setAttributeNS(null, 'x2', window.innerWidth);
        linex.setAttributeNS(null, 'y1', e.clientY);
        linex.setAttributeNS(null, 'y2', e.clientY);

        liney.setAttributeNS(null, 'x1', e.clientX);
        liney.setAttributeNS(null, 'x2', e.clientX);
        liney.setAttributeNS(null, 'y2', window.innerHeight);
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