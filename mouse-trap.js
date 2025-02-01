let circles = [];
let box;

class Circle {
    constructor(x, y) {
        this.x = x;
        this.y = y;
        this.diameter = 50; 
        this.isTrapped = false; 
        this.HTML = null; 
        this.draw(); 
        circles.push(this); 
    }

    draw() {
        this.HTML = document.createElement("div");
        this.HTML.classList.add("circle");
        this.HTML.style.position = "absolute";
        this.HTML.style.top = `${this.y}px`;
        this.HTML.style.left = `${this.x}px`;
        this.HTML.style.width = `${this.diameter}px`;
        this.HTML.style.height = `${this.diameter}px`;
        this.HTML.style.background = "white";
        document.body.appendChild(this.HTML);
    }

    move(x, y) {
        this.trapped(); 
        if (!this.isTrapped) {
            this.updatePosition(x, y); 
        } else {
            if (this.inRectangle(x, y)) {
                this.updatePosition(x, y);
            } else {
                if (this.inRectangle(x, this.y)) {
                    this.updatePosition(x, this.y);
                } else if (this.inRectangle(this.x, y)) {
                    this.updatePosition(this.x, y);
                }
            }
        }
    }

    updatePosition(x, y) {
        this.x = x;
        this.y = y;
        this.HTML.style.top = `${this.y}px`;
        this.HTML.style.left = `${this.x}px`;
    }

    trapped() {
        this.isTrapped =
            this.x > box.x &&
            this.x + this.diameter < box.x + box.width &&
            this.y > box.y &&
            this.y + this.diameter < box.y + box.height;
        this.HTML.style.background = this.isTrapped ? "var(--purple)" : "white";
    }

    inRectangle(x, y) {
        return (
            x > box.x &&
            x + this.diameter < box.x + box.width &&
            y > box.y &&
            y + this.diameter < box.y + box.height
        );
    }
}

class Box {
    constructor() {
        this.HTML = document.createElement("div");
        this.HTML.classList.add("box");
        this.HTML.style.position = "absolute";
        this.HTML.style.top = "50%";
        this.HTML.style.left = "50%";
        this.HTML.style.transform = "translate(-50%, -50%)";
        document.body.appendChild(this.HTML);
        this.updateDimensions(); 
        window.addEventListener("resize", () => this.updateDimensions());
    }

    updateDimensions() {
        this.x = this.HTML.offsetLeft - this.HTML.offsetWidth / 2 - 1; 
        this.y = this.HTML.offsetTop - this.HTML.offsetHeight / 2 - 1;
        this.width = this.HTML.offsetWidth + 1;
        this.height = this.HTML.offsetHeight + 1;
    }
}

function createCircle(event) {
    if (!event || !box) return;
    new Circle(event.clientX - 25, event.clientY - 25); 
}

function moveCircle(event) {
    if (!event || circles.length === 0 || !box) return;
    circles[circles.length - 1].move(event.clientX - 25, event.clientY - 25); 
}

function setBox() {
    box = new Box();
}

function getCirclesPos() {
    return circles.map(circle => [circle.x, circle.y]);
}

document.addEventListener('click', createCircle);
document.addEventListener('mousemove', moveCircle);

export { createCircle, moveCircle, setBox, getCirclesPos };
