import { styles } from "./pimp-my-style.data.js";
let idx = 0;
let state = true;
export function pimp() {
    const button = document.querySelector("button.button");
    if (state) {
        if (idx < styles.length) {
            button.classList.add(styles[idx]);
            idx++;
        } else {
            state = false;
            button.classList.add("unpimp");
        }
    } else {
        if (idx > 0) {
            idx--;
            button.classList.remove(styles[idx]);
        } else {
            state = true;
            button.classList.remove("unpimp");
        }
    }
    if (idx === styles.length) {
        button.classList.add("unpimp");
    }
}
document.querySelector("button.button").addEventListener("click", pimp);
