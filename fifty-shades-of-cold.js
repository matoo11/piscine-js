import { colors } from "./fifty-shades-of-cold.data.js";
export function generateClasses() {
    const style = document.createElement("style");
    style.textContent = colors.map(color => `.${color} { background: ${color}; }`).join("\n");
    document.head.appendChild(style);
}
export function generateColdShades() {
    const coldShades = colors.filter(color => /(aqua|blue|turquoise|green|cyan|navy|purple)/i.test(color));
    coldShades.forEach(color => {
        const div = document.createElement("div");
        div.className = color;
        div.textContent = color;
        document.body.appendChild(div);
    });
}
export function choseShade(shade) {
    document.querySelectorAll("div").forEach(div => div.className = shade);
}