let element;
let inbox = true;
let x;
let y;
let newcircle;

export function createCircle() {
    addEventListener("click", function () {
        newcircle = document.createElement("div");
        newcircle.className = "circle";
        if (inbox) {
            newcircle.style.background = "white";
            newcircle.style.left = x;
            newcircle.style.top = y;
        } else {
            newcircle.style.background = 'var(--purple)';
            newcircle.style.left = x;
            newcircle.style.top = y;
        }
        document.body.appendChild(newcircle);
        inbox = true;
    });
}

export function moveCircle() {
    addEventListener("mousemove", e => {
        document.querySelectorAll(".circleRem").forEach((elem) => {
            elem.remove();
        });
        x = e.clientX - 25 + "px";
        y = e.clientY - 25 + "px";
        let newCircle = document.createElement("div");
        newCircle.className = "circle";
        newCircle.classList.add("circleRem");
        if (inbox) {
            newCircle.style.background = "white";
        } else {
            newCircle.style.background = 'var(--purple)';
        }
        newCircle.style.left = e.clientX - 25 + "px";
        newCircle.style.top = e.clientY - 25 + "px";

        document.body.appendChild(newCircle);
        if ((e.clientX >= element.getBoundingClientRect().left + 25 && e.clientX <= element.getBoundingClientRect().right - 25) && (e.clientY >= element.getBoundingClientRect().top + 25 && e.clientY <= element.getBoundingClientRect().bottom - 25)) {
            document.querySelector(".circle").style.background = 'var(--purple)';
            inbox = false;
        }
        if (!inbox) {
            if (e.clientX - 25 < element.getBoundingClientRect().left) {
                newCircle.style.left = element.getBoundingClientRect().left + "px";
                document.querySelector(".circle").style.background = 'var(--purple)';
            }
            if (e.clientX + 25 > element.getBoundingClientRect().right) {
                newCircle.style.left = element.getBoundingClientRect().right - 50 + "px";
                document.querySelector(".circle").style.background = 'var(--purple)';
            }
            if (e.clientY - 25 < element.getBoundingClientRect().top) {
                newCircle.style.top = element.getBoundingClientRect().top + "px";
                document.querySelector(".circle").style.background = 'var(--purple)';
            }
            if (e.clientY + 25 > element.getBoundingClientRect().bottom) {
                newCircle.style.top = element.getBoundingClientRect().bottom - 50 + "px";
                document.querySelector(".circle").style.background = 'var(--purple)';
            }
        }
    });
}

export function setBox() {
    element = document.createElement("div");
    element.className = "box";
    document.body.appendChild(element);
    console.log(element.getBoundingClientRect().bottom);
}
