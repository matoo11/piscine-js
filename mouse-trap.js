let trapped = false;
const boxLeft = window.innerWidth / 2 - (window.innerWidth / 4 / 2);
const boxRight = window.innerWidth / 2 + (window.innerWidth / 4 / 2);
const boxTop = window.innerHeight / 2 + (window.innerHeight / 4 / 2);
const boxBottom = window.innerHeight / 2 - (window.innerHeight / 4 / 2);

export const createCircle = () => {
    document.addEventListener("click", (event) => {
        const div = document.createElement("div");
        div.className = "circle";
        div.style.position = "absolute";
        div.style.top = `${event.clientY - 25}px`;
        div.style.left = `${event.clientX - 25}px`;
        div.style.background = "white";
        document.body.appendChild(div);

        trapped =
            event.clientY + 25 < boxTop &&
            event.clientY - 25 > boxBottom &&
            event.clientX - 25 > boxLeft &&
            event.clientX + 25 < boxRight;
        if (trapped) div.style.background = "var(--purple)";
    });
};

export const moveCircle = () => {
    document.addEventListener("mousemove", (event) => {
        const circles = document.getElementsByClassName("circle");
        if (circles.length === 0) return;

        const lastCircle = circles[circles.length - 1];

        trapped =
            event.clientY + 25 < boxTop &&
            event.clientY - 25 > boxBottom &&
            event.clientX - 25 > boxLeft &&
            event.clientX + 25 < boxRight;
        if (trapped) lastCircle.style.background = "var(--purple)";

        let xDisplace = 0,
            yDisplace = 0;
        if (trapped) {
            if (event.clientX - 26 < boxLeft) xDisplace = event.clientX - boxLeft - 25 - 1;
            if (event.clientX + 26 > boxRight) xDisplace = event.clientX - boxRight + 25 + 1;
            if (event.clientY - 26 < boxBottom) yDisplace = event.clientY - boxBottom - 25 - 1;
            if (event.clientY + 26 > boxTop) yDisplace = event.clientY - boxTop + 25 + 1;
        }

        lastCircle.style.left = `${event.clientX - 25 - xDisplace}px`;
        lastCircle.style.top = `${event.clientY - 25 - yDisplace}px`;
    });
};

export const setBox = () => {
    const box = document.createElement("div");
    box.className = "box";
    document.body.appendChild(box);
};
