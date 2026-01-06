const canvas = document.getElementById("scene");
const ctx = canvas.getContext("2d");

function resize(){
  canvas.width = innerWidth;
  canvas.height = innerHeight;
}
resize();
window.addEventListener("resize", resize);

const text = "Shahriyor Chempion 2026 – InshaAllah";
ctx.font = "bold 50px Arial";
ctx.textAlign = "center";
ctx.textBaseline = "middle";

// Offscreen canvas
const offCanvas = document.createElement("canvas");
offCanvas.width = canvas.width;
offCanvas.height = canvas.height;
const offCtx = offCanvas.getContext("2d");
offCtx.font = ctx.font;
offCtx.textAlign = "center";
offCtx.textBaseline = "middle";
offCtx.fillStyle = "#fff";
offCtx.fillText(text, canvas.width/2, canvas.height/2);

// Nuqtalarni olish
const imageData = offCtx.getImageData(0,0,canvas.width,canvas.height);
const particles = [];
for(let y=0; y<canvas.height; y+=6){
  for(let x=0; x<canvas.width; x+=6){
    const idx = (y*canvas.width + x)*4;
    if(imageData.data[idx+3]>128){
      particles.push({
        x: Math.random()*canvas.width,
        y: Math.random()*canvas.height,
        tx: x,
        ty: y,
        vx: 0,
        vy: 0,
        delay: Math.random()*150 // random delay (0-150 frame) → asta paydo bo‘lish
      });
    }
  }
}

let frameCount = 0;

function animate(){
  ctx.fillStyle = "#000";
  ctx.fillRect(0,0,canvas.width,canvas.height);

  frameCount++;

  for(const p of particles){
    if(frameCount > p.delay){ // delay tugagach harakat boshlaydi
      const dx = (p.tx - p.x) * 0.03; // kichik multiplikator → sekinroq
      const dy = (p.ty - p.y) * 0.03;
      p.vx += dx;
      p.vy += dy;
      p.vx *= 0.88;
      p.vy *= 0.88;
      p.x += p.vx;
      p.y += p.vy;

      ctx.fillStyle = "#fff";
      ctx.shadowBlur = 8;
      ctx.shadowColor = "#fff";
      ctx.fillRect(p.x, p.y, 2, 2);
    }
  }

  requestAnimationFrame(animate);
}

animate();
