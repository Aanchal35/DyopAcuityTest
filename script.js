const canvas = document.getElementById('circleCanvas');
const ctx = canvas?.getContext('2d');

let radiusIndex = 0;
const radii = [40, 50, 60, 70, 80];
let angle = 0;
let direction = 1;
let speed = 0.05;
let animation;
let auto = false;

let whiteColor = 'white';
let blackColor = 'black';

function drawDashedCircle(r, segments = 24) {
  for (let i = 0; i < segments; i++) {
    ctx.beginPath();
    ctx.arc(0, 0, r, (i * Math.PI) / (segments / 2), ((i + 1) * Math.PI) / (segments / 2));
    ctx.strokeStyle = i % 2 === 0 ? blackColor : whiteColor;
    ctx.lineWidth = 10;
    ctx.stroke();
  }
}

function draw() {
  ctx.clearRect(0, 0, canvas.width, canvas.height);
  ctx.save();
  ctx.translate(canvas.width / 2, canvas.height / 2);
  ctx.rotate(angle);
  drawDashedCircle(radii[radiusIndex]);
  ctx.restore();
}

function animate() {
  angle += direction * speed;
  draw();
  animation = requestAnimationFrame(animate);
}

function rotate(dir) {
  direction = dir;
  if (!animation) animate();
}

function stopRotation() {
  cancelAnimationFrame(animation);
  animation = null;
}

function setSpeed(val) {
  speed = val * 0.01;
}

function toggleAuto() {
  auto = !auto;
  if (auto) {
    setInterval(() => showNext(), 2000);
  }
}

function showNext() {
  radiusIndex = (radiusIndex + 1) % radii.length;
}

function changeColorTheme() {
  const theme = document.getElementById('colorTheme').value;
  switch (theme) {
    case 'redgreen':
      whiteColor = 'red';
      blackColor = 'green';
      break;
    case 'redyellow':
      whiteColor = 'red';
      blackColor = 'yellow';
      break;
    case 'yellowgreen':
      whiteColor = 'yellow';
      blackColor = 'green';
      break;
    default:
      whiteColor = 'white';
      blackColor = 'black';
  }
}

