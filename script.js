const password = document.getElementById("password")
const bar = document.getElementById("bar")

const strength = document.getElementById("strength")
const entropy = document.getElementById("entropy")
const time = document.getElementById("time")
const suggestions = document.getElementById("suggestions")

password.addEventListener("input", analyze)

function analyze(){

const value = password.value

let charset = 0

if(/[a-z]/.test(value)) charset += 26
if(/[A-Z]/.test(value)) charset += 26
if(/[0-9]/.test(value)) charset += 10
if(/[!@#$%^&*]/.test(value)) charset += 32

const entropyValue = value.length * Math.log2(charset || 1)

entropy.innerText = "Entropy: " + entropyValue.toFixed(2) + " bits"

let score = 0

if(value.length >= 8) score++
if(/[A-Z]/.test(value)) score++
if(/[0-9]/.test(value)) score++
if(/[!@#$%^&*]/.test(value)) score++
if(value.length >= 12) score++

updateStrength(score)

generateSuggestions(value)

}

function updateStrength(score){

let level=""
let width=0

if(score<=1){
level="Very Weak"
width=20
}

else if(score==2){
level="Weak"
width=40
}

else if(score==3){
level="Medium"
width=60
}

else if(score==4){
level="Strong"
width=80
}

else{
level="Unbreakable"
width=100
}

bar.style.width = width + "%"

strength.innerText="Strength: " + level

estimateCrackTime(width)

}

function estimateCrackTime(width){

let crack=""

if(width<=20) crack="Seconds"
else if(width<=40) crack="Minutes"
else if(width<=60) crack="Days"
else if(width<=80) crack="Years"
else crack="Centuries"

time.innerText="Estimated Crack Time: " + crack

}

function generateSuggestions(pass){

let tips=[]

if(pass.length<12) tips.push("Use at least 12 characters")

if(!/[A-Z]/.test(pass)) tips.push("Add uppercase letters")

if(!/[0-9]/.test(pass)) tips.push("Add numbers")

if(!/[!@#$%^&*]/.test(pass)) tips.push("Add symbols")

if(tips.length==0){

suggestions.innerText="Suggestions: Password is extremely secure"

}else{

suggestions.innerText="Suggestions: " + tips.join(", ")

}

}

function togglePassword(){

if(password.type=="password"){
password.type="text"
}else{
password.type="password"
}

}

/* MATRIX BACKGROUND */

const canvas = document.getElementById("matrix")
const ctx = canvas.getContext("2d")

canvas.height = window.innerHeight
canvas.width = window.innerWidth

const letters = "01ABCDEFGHIJKLMNOPQRSTUVWXYZ"

const fontSize = 14
const columns = canvas.width / fontSize

const drops = []

for(let i=0;i<columns;i++){
drops[i]=1
}

function draw(){

ctx.fillStyle="rgba(0,0,0,0.05)"
ctx.fillRect(0,0,canvas.width,canvas.height)

ctx.fillStyle="#00ff9d"
ctx.font=fontSize+"px monospace"

for(let i=0;i<drops.length;i++){

const text = letters[Math.floor(Math.random()*letters.length)]

ctx.fillText(text,i*fontSize,drops[i]*fontSize)

if(drops[i]*fontSize > canvas.height && Math.random()>0.975){
drops[i]=0
}

drops[i]++

}

}

setInterval(draw,33)