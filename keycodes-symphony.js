document.addEventListener("keydown", function (event) {
    compose(event);
});
export function compose(e) {
    if (e === undefined) {
        return;
    }
    if (e.key >= "a" && e.key <= "z") {
        const shadeValue = (255 / 26) * (e.key.charCodeAt(0) - 97);
        const backgroundColor = `rgb(${shadeValue}, ${shadeValue}, ${shadeValue})`;
        const div = document.createElement("div");
        div.classList.add("note");
        div.style.backgroundColor = backgroundColor;
        div.innerHTML = e.key;
        document.body.appendChild(div);
    }
}