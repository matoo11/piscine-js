document.addEventListener("keydown", function (event) {
    compose(event);
});
export function compose(e) {
    if (e === undefined) {
        return;
    }
    if (e.key === "a") {
        const div = document.createElement("div");
        div.classList.add("note");
        div.style.backgroundColor = "red";
        div.innerHTML = "a";
        document.body.appendChild(div);
    }
}