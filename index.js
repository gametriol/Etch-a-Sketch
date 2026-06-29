const container = document.querySelector(".container");

container.addEventListener("mouseover", (event) => {
    if (!event.target.classList.contains("pixel")) return;

    const button = event.target;

    let opacity = parseFloat(button.style.opacity) || 0;
    opacity = Math.min(opacity + 0.1, 1);

    button.style.backgroundColor = "black";
    button.style.opacity = opacity;
});



function addButt(percent,x) {
    if(x>100){
        alert("What the fuck dude");
        return;
    }
  const container = document.querySelector(".container");
  container.innerHTML = "";
  for (let i = 0; i < x*x; i++) {
    const button = document.createElement("button");
    button.classList.add("pixel");
    button.style.width=`${percent}%`;
    button.style.height=`${percent}%`;
    container.appendChild(button);
  }
}

const butt = document.getElementById("submit");
butt.addEventListener("click",()=>{
    const aa = document.getElementById("square");
    const size = Number(aa.value);
    const percent = 100/size;
    addButt(percent,aa.value);
})
