import { gossips } from "./gossip-grid.data.js";

export function grid() {
    createForm();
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