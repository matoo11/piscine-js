export function build(number) {
    for (let i = 1; i <= number; i++) {
        const b = document.createElement("div");
        b.id = `brick-${i}`;
        if (i % 3 === 2) b.setAttribute("data-foundation", "true"); 
        document.body.appendChild(b);
    }
}
export function repair(...ids) {
    ids.forEach(function (id) {
        let brick = document.getElementById(id);
        if (brick.hasAttribute("data-foundation")) { 
            brick.setAttribute("data-repaired", "in progress"); 
        } else {
            brick.setAttribute("data-repaired", true); 
        }
    });
}
export function destroy() {
    let bricks = document.querySelectorAll("div");
    let lastBrick = bricks[bricks.length - 1];
    lastBrick.parentNode.removeChild(lastBrick); 
}