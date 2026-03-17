const sky=document.getElementById("sky")

/* ESTRELLAS DE FONDO */

for(let i=0;i<500;i++){

const star=document.createElement("div")
star.className="fondo-estrella"

star.style.left=Math.random()*3000+"px"
star.style.top=Math.random()*2000+"px"

star.style.animationDelay=Math.random()*3+"s"

sky.appendChild(star)

}

/* NEBULAS */

for(let i=0;i<6;i++){

const nebula=document.createElement("div")
nebula.className="nebula"

nebula.style.left=Math.random()*2800+"px"
nebula.style.top=Math.random()*1800+"px"

sky.appendChild(nebula)

}

/* ESTRELLAS FUGACES */

function crearFugaz(){

const star=document.createElement("div")
star.className="fugaz"

let x=Math.random()*2800
let y=Math.random()*800

star.style.left=x+"px"
star.style.top=y+"px"

sky.appendChild(star)

const velocidad=12

const anim=setInterval(()=>{

x+=velocidad
y+=velocidad*0.5

star.style.left=x+"px"
star.style.top=y+"px"

if(x>3200 || y>2200){

clearInterval(anim)
star.remove()

}

},16)

}

setInterval(crearFugaz,4000)

/* DRAG DEL CIELO */

let isDragging=false
let lastX=0
let lastY=0
let offsetX=0
let offsetY=0
let velX=0
let velY=0

const friction=0.95

document.addEventListener("mousedown",e=>{
isDragging=true
lastX=e.clientX
lastY=e.clientY
})

document.addEventListener("mouseup",()=>isDragging=false)

document.addEventListener("mousemove",e=>{

if(!isDragging)return

const dx=e.clientX-lastX
const dy=e.clientY-lastY

offsetX+=dx
offsetY+=dy

sky.style.left=offsetX+"px"
sky.style.top=offsetY+"px"

velX=dx
velY=dy

lastX=e.clientX
lastY=e.clientY

})

function animate(){

requestAnimationFrame(animate)

if(!isDragging){

offsetX+=velX
offsetY+=velY

sky.style.left=offsetX+"px"
sky.style.top=offsetY+"px"

velX*=friction
velY*=friction

}

}

animate()