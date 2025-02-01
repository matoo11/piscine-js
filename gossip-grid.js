import { gossips } from "./gossip-grid.data.js";

export function grid() {
    createForm();
    createRanges();
    renderGossips();
}

function createForm() {
    const data = document.createElement("data");
    data.classList.add("gossip");
    const textarea = document.createElement("textarea");
    const button = document.createElement("button");
    button.textContent = "Share gossip!";
    button.type = "submit";
    button.addEventListener("click", (e) => {
        e.preventDefault();
        const gossip = textarea.value.trim();
        if (gossip) {
            gossips.unshift(gossip);
            clearGossips();
            textarea.value = "";
            renderGossips();
        }
    });
    data.append(textarea, button);
    document.body.appendChild(data);
}

function clearGossips() {
    document.querySelectorAll(".gossip:not(data)").forEach(card => card.remove());
}

function renderGossips() {
    gossips.forEach(gossip => {
        const div = document.createElement("div");
        div.classList.add("gossip");
        div.textContent = gossip;
        document.body.appendChild(div);
    });
}

function createRanges() {
    const ranges = document.createElement("div");
    ranges.classList.add("ranges");
    const widthRange = createRange("width", 200, 800, 400, (value) => {
        document.querySelectorAll(".gossip").forEach(card => card.style.width = `${value}px`);
    });
    const fontSizeRange = createRange("fontSize", 20, 40, 30, (value) => {
        document.querySelectorAll(".gossip").forEach(card => card.style.fontSize = `${value}px`);
    });
    const backgroundColorRange = createRange("background", 20, 75, 50, (value) => {
        document.querySelectorAll(".gossip").forEach(card => card.style.backgroundColor = `hsl(280, 50%, ${value}%)`);
    });
    ranges.append(widthRange, fontSizeRange, backgroundColorRange);
    document.body.appendChild(ranges);
}

function createRange(id, min, max, value, onChange) {
    const range = document.createElement("input");
    range.type = "range";
    range.id = id;
    range.min = min;
    range.max = max;
    range.value = value;
    range.addEventListener("input", (e) => onChange(e.target.value));
    return range;
}