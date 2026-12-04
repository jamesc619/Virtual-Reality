let scene, rockets=[];
let rnd = (l,u) => Math.floor(Math.random()*(u-l) + l);
let launch = false;


window.addEventListener("DOMContentLoaded",function() {
  scene = document.querySelector("a-scene");
  button = document.querySelector("#blastoff");
  button.x = 0;
  button.z = -2;

  button.addEventListener("click",function(){
    this.setAttribute("position",{x:this.x, y:0.97, z:this.z});
    launch=true;

  })
  for(let i=-10; i<10;i+=2){
    rocket = new Rocket(i, 0, -2);
    rockets.push(rocket);
  }
  
  loop();
})

function loop(){
  for(let rocket of rockets){
    if(launch){
    rocket.launch();
    }
    if(rocket.done){
    button.setAttribute("position",{x:button.x, y:1, z:button.z})
  }
  }



    
  window.requestAnimationFrame(loop);
}