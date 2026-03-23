const canvas = document.getElementById("canvas")
const ctx = canvas.getContext("2d")

canvas.width = window.innerWidth
canvas.height = window.innerHeight


// FLORES CRESCENDO

canvas.addEventListener("click", function(e){

let x = e.clientX
let y = e.clientY

growFlower(x,y)

})


function growFlower(x,y){

let height = 0

let grow = setInterval(()=>{

ctx.beginPath()
ctx.moveTo(x,y)
ctx.lineTo(x,y-height)

ctx.strokeStyle="green"
ctx.lineWidth=3
ctx.stroke()

height++

if(height > 80){

clearInterval(grow)

drawPetals(x,y-height)

}

},20)

}



function drawPetals(x,y){

ctx.beginPath()

ctx.arc(x-5,y,6,0,Math.PI*2)
ctx.arc(x+5,y,6,0,Math.PI*2)
ctx.arc(x,y-5,6,0,Math.PI*2)
ctx.arc(x,y+5,6,0,Math.PI*2)

ctx.fillStyle="pink"
ctx.fill()

}



// CORAÇÕES SUBINDO

function createHeart(){

let heart = document.createElement("div")

heart.innerHTML="❤️"

heart.style.position="fixed"
heart.style.left=Math.random()*window.innerWidth+"px"
heart.style.bottom="0px"
heart.style.fontSize="24px"

document.body.appendChild(heart)

let pos = 0

let subir = setInterval(()=>{

pos++

heart.style.bottom = pos+"px"

if(pos > window.innerHeight){

heart.remove()
clearInterval(subir)

}

},20)

}

setInterval(createHeart,800)



// CONTADOR

const inicio = new Date("2025-06-17") // coloque a data real

function atualizar(){

const agora = new Date()

const diff = agora - inicio

const dias = Math.floor(diff/(1000*60*60*24))
const horas = Math.floor((diff/(1000*60*60))%24)
const minutos = Math.floor((diff/(1000*60))%60)

document.getElementById("contador").innerText =
`Estamos juntos há ${dias} dias, ${horas} horas e ${minutos} minutos ❤️`

}

setInterval(atualizar,1000)

// efeito aparecer nas fotos

const fotos = document.querySelectorAll(".fotos img")

setTimeout(()=>{

fotos.forEach((foto,i)=>{

setTimeout(()=>{

foto.style.opacity=1

}, i*500)

})

},1000)



// abrir foto grande

const modal = document.getElementById("modal")
const modalImg = document.getElementById("modal-img")

fotos.forEach(img=>{

img.addEventListener("click",()=>{

modal.style.display="flex"
modalImg.src = img.src

})

})

modal.addEventListener("click",()=>{

modal.style.display="none"

})



// flores caindo

function flowerFall(){

let flower = document.createElement("div")

flower.innerHTML="🌸"

flower.style.position="fixed"
flower.style.top="-20px"
flower.style.left=Math.random()*window.innerWidth+"px"
flower.style.fontSize="20px"

document.body.appendChild(flower)

let pos=0

let fall = setInterval(()=>{

pos+=2
flower.style.top = pos+"px"

if(pos>window.innerHeight){

flower.remove()
clearInterval(fall)

}

},20)

}

setInterval(flowerFall,700)