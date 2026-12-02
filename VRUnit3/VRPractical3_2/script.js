let scene;
let rnd = (l,u) => Math.floor(Math.random()*(u-l) + l);


window.addEventListener("DOMContentLoaded",function() {
  scene = document.querySelector("a-scene");
  button = document.querySelector("#blastoff");
  button.x = 0;
  button.z = -2;

  button.addEventListener("click",function(){
    this.setAttribute("position",{x:this.x, y:0.97, z:this.z});
    rocket.clicked=true;

  })

  rocket = new Rocket(0, 0, -3);

  
  loop();
})

function loop(){
  rocket.launch();
  if(rocket.done){
    button.setAttribute("position",{x:this.x, y:1, z:this.z})
  }
  console.log(rocket.timer)

    
  window.requestAnimationFrame(loop);
}