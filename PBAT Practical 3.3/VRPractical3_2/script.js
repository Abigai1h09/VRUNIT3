let rnd = (l,u) => Math.floor(Math.random()*(u-l) + l);
let scene, snowmen = [ ], snowflakes = [ ], clouds = [ ];


window.addEventListener("DOMContentLoaded",function() {
  scene = document.querySelector("a-scene")

   for(let i = 0; i < 20; i++){
    let x = rnd(-20,20);
    let z = rnd(-20,20);
    let tree = new Tree(x, 0 , z);
    tree.scale(rnd(1,4));
  }

  for(let i = 0; i < 20; i++){
    let x = rnd(-20,20);
    let z = rnd(-20,20);
    let snowman = new Snowman(x,z);
    snowmen.push(snowman);
  }
  
   for(let i = 0; i < 20; i++){
    let x = rnd(-20,20);
    let y = rnd(5,25);
    let z = rnd(-20,20);
    let cloud = new Cloud(x,y,z);
    clouds.push(cloud);
  }

     for(let i = 0; i < 20; i++){
    let x = rnd(-20,20);
    let y = rnd(5,25);
    let z = rnd(-20,20);
    let snowflake = new Snowflake(x,y,z);
    snowflakes.push(snowflake);
  }

  loop();
})

function loop(){
 for(let snowman of snowmen){
    snowman.spin();
  }

  for(let snowflake of snowflakes){
    snowflake.fall();
  }
    
    for(let cloud of clouds){
    cloud.fly();
  }
  window.requestAnimationFrame(loop);
}
