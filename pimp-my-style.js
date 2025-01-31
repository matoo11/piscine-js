import { styles } from "./pimp-my-style.data.js";
var x = 0;
export function pimp() {
    var button = document.querySelector("button.button");
    if (!button.classList.contains("unpimp")) {
        if (x < styles.length) {
            button.classList.add(styles[x]); 
            x++;
        }
        if (x === styles.length) {
            button.classList.add("unpimp"); 
        }
    } else {
        if (x > 0) {
            x--;
            button.classList.remove(styles[x]);
        }
        if (x === 0) {
            button.classList.remove("unpimp"); 
        }
    }
}