import { styles } from "./pimp-my-style.data.js";
let idx = 0;
let state = true;
function pimp() {
    const button = document.querySelector("button.button");
    if (state) {
        if (idx < styles.length) {
            button.classList.add(styles[idx++]);
        } else {
            state = false;
            button.classList.add("unpimp");
        }
    } else {
        if (idx > 0) {
            button.classList.remove(styles[--idx]);
        } else {
            state = true;
            button.classList.remove("unpimp");
        }
    }
}
document.addEventListener("DOMContentLoaded", () => {
    document.querySelector("button.button").addEventListener("click", pimp);
});
export { pimp };