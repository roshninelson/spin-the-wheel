const canvas = document.getElementById("wheel");
const ctx = canvas.getContext("2d");

let options = [];
let startAngle = 0;
let arc = 0;

const colors = [
  "#ffcc00",
  "#ff6600",
  "#ff0055",
  "#8a2be2",
  "#0066ff",
  "#00cc99"
];

function addOption(){

  const input = document.getElementById("optionInput");

  if(input.value === "") return;

  options.push(input.value);

  input.value = "";

  displayOptions();

  drawWheel();
}

function displayOptions(){

  const list = document.getElementById("optionList");

  list.innerHTML = "";

  options.forEach(option => {

    const li = document.createElement("li");

    li.textContent = option;

    list.appendChild(li);
  });
}

function clearOptions(){

  options = [];

  displayOptions();

  drawWheel();

  document.getElementById("result").innerText =
  "Result: ???";
}

function drawWheel(){

  if(options.length === 0){

    ctx.clearRect(0,0,500,500);

    return;
  }

  arc = Math.PI * 2 / options.length;

  ctx.clearRect(0,0,500,500);

  for(let i=0;i<options.length;i++){

    const angle = startAngle + i * arc;

    ctx.beginPath();

    ctx.fillStyle = colors[i % colors.length];

    ctx.moveTo(250,250);

    ctx.arc(250,250,250,angle,angle+arc,false);

    ctx.fill();

    ctx.save();

    ctx.translate(
    250 + Math.cos(angle + arc/2) * 170,
    250 + Math.sin(angle + arc/2) * 170
    );

    ctx.rotate(angle + arc/2 + Math.PI/2);

    ctx.fillStyle = "white";

    ctx.font = "bold 22px Arial";

    ctx.textAlign = "center";

    ctx.fillText(
        options[i].substring(0,10),
        0,
        0
    );

    ctx.restore();
  }
}

function spinWheel(){

  if(options.length < 2){

    alert("Add at least 2 options");

    return;
  }

  let spinAngle = Math.random() * 3000 + 3000;

  let duration = 4000;

  let start = null;

  function animate(timestamp){

    if(!start) start = timestamp;

    let progress = timestamp - start;

    let rotation = easeOut(progress,0,spinAngle,duration);

    startAngle = rotation * Math.PI / 180;

    drawWheel();

    if(progress < duration){

      requestAnimationFrame(animate);

    }else{

      const degrees =
      startAngle * 180 / Math.PI + 90;

      const arcd =
      arc * 180 / Math.PI;

      const index =
      Math.floor((360 - degrees % 360) / arcd);

      document.getElementById("result").innerText =
      "🎉 " + options[index];
    }
  }

  requestAnimationFrame(animate);
}

function easeOut(t,b,c,d){

  let ts = (t/=d)*t;

  let tc = ts*t;

  return b+c*(tc + -3*ts + 3*t);
}

drawWheel();