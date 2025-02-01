document.addEventListener("keydown", function (event) {
    compose(event);
});
export function compose(even) {
    if (even === undefined) {
        return;
    }
    const isLetter = even.key >= "a" && even.key <= "z";
    if (isLetter) {
        const shadeValue = (255 / 26) * (even.key.charCodeAt(0) - 97);
        const backgroundColor = `rgb(${shadeValue}, ${shadeValue}, ${shadeValue})`;

        const div = document.createElement("div");
        div.classList.add("note");
        div.style.backgroundColor = backgroundColor;
        div.innerHTML = even.key;
        document.body.appendChild(div);
    } else if (even.key === "Backspace") {
        const notes = document.getElementsByClassName("note");
        if (notes.length > 0) {
            notes[notes.length - 1].remove();
        }
    } else if (even.key === "Escape") {
        const notes = document.getElementsByClassName("note");
        while (notes.length > 0) {
            notes[0].remove();
        }
    }
}