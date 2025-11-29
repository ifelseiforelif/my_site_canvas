const canvas = document.getElementById("canvas");
const context = canvas.getContext("2d");
canvas.width = window.innerWidth; // полотно на весь екран
canvas.height = window.innerHeight;
let coords = []; // масив координат

const radius = 5;

let isMouseDown = false; // чи затиснута миша

context.lineWidth = radius * 2; // товщина лінії у пікселях

canvas.addEventListener("mousedown", () => {
  isMouseDown = true; // початок малювання
});

canvas.addEventListener("mouseup", () => {
  context.beginPath(); // новий шлях
  coords.push("mouseup"); // маркер розриву
  isMouseDown = false; // кінець малювання
});

canvas.addEventListener("mousemove", (event) => {
  if (isMouseDown) {
    coords.push([event.clientX, event.clientY]); // запис координат
    context.lineTo(event.clientX, event.clientY); // лінія
    context.stroke();
    context.beginPath();
    context.arc(event.clientX, event.clientY, radius, 0, 2 * Math.PI, false); // крапка
    context.fill();
    context.beginPath();
    context.moveTo(event.clientX, event.clientY); // початок нової лінії
  }
});

document.addEventListener("keydown", (event) => {
  if (event.key === "Delete") {
    // Delete
    clear();
  }
  if (event.key === "s") {
    // S — зберегти
    localStorage.setItem("coords", JSON.stringify(coords));
  }
  if (event.key === "Enter") {
    // Enter — відтворити
    clear();
    coords = JSON.parse(localStorage.getItem("coords"));
    draw();
  }
});

function clear() {
  context.clearRect(0, 0, canvas.width, canvas.height); // очистити полотно
}

function draw() {
  let timer = setInterval(() => {
    if (coords.length === 0) {
      // кінець масиву
      clearInterval(timer);
      context.beginPath();
      return;
    }

    let coord = coords.shift(); // беремо першу точку

    if (coord === "mouseup") {
      // розрив лінії
      context.beginPath();
      return;
    }

    let event = { clientX: coord[0], clientY: coord[1] };

    context.lineTo(event.clientX, event.clientY); // малюємо відтворення
    context.stroke();

    context.beginPath();
    context.arc(event.clientX, event.clientY, radius, 0, 2 * Math.PI, false);
    context.fill();

    context.beginPath();
    context.moveTo(event.clientX, event.clientY);
  }, 20);
}
