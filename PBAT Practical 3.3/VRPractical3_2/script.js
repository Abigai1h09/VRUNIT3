let rnd = (l,u) => Math.floor(Math.random()*(u-l) + l);
let scene, snowmen = [ ], snowflakes = [ ], clouds = [ ], score_text, score = 0, camera;


window.addEventListener("DOMContentLoaded",function() {
  scene = document.querySelector("a-scene");
  score_text = document.getElementById("score");
  camera = document.querySelector("a-camera");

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

setTimeout(loop,100);
})

function loop(){
//  for(let snowman of snowmen){
//     snowman.spin();
//   }

  for(let snowflake of snowflakes){
    snowflake.fall();
  }
    
    for(let cloud of clouds){
    cloud.fly();
  }

  for(let snowman of snowmen){
    snowman.spin();
    if(distance(snowman.obj,camera) < 1.5){
      snowman.turn = true;
      console.log(1);
    }
  }
  window.requestAnimationFrame(loop);
}
function distance(obj1,obj2){
  let x1 = obj1.object3D.position.x;
  let y1 = obj1.object3D.position.y;
  let z1 = obj1.object3D.position.z;
  let x2 = obj2.object3D.position.x;
  let y2 = obj2.object3D.position.y;
  let z2 = obj2.object3D.position.z;

  let d = Math.sqrt(Math.pow(x1-x2,2) + Math.pow(y1-y2,2) + Math.pow(z1-z2,2));
  return d;
}
