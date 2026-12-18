class Snowflake{
  constructor(x,y,z){
    this.x = x;
    this.y = y;
    this.z = z;
    this.dy = 0.04;
    this.flag = false;
    this.obj = document.createElement("a-sphere");
    this.obj.setAttribute("radius",0.4);
    this.obj.setAttribute("opacity",0.75);
    this.obj.setAttribute("position",{x:x,y:y,z:z});

    
   this.obj.setAttribute("interact", "");
  
   this.obj.addEventListener("click", ()=>{
      this.flag = true;
      score++;
      score_text.setAttribute("value", `Score: ${score}`);
    
   });
    scene.append( this.obj );
  }

  fall(){
    this.y -= this.dy;
    this.obj.setAttribute("position",{x:this.x, y:this.y, z:this.z})
    if(this.y < 0){
      this.y = rnd(10,20);
    }
  }
    update(){
      if(this.flag){
        this.obj.setAttribute("opacity",0);
      }
    }
  }