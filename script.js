import { weatherMap } from "./supplement/weather.js"


const balloons = [
  `<img class="balloon" src="/images/balloons/balloon1.png">`,
  `<img class="balloon" src="/images/balloons/balloon2.png">`,
  `<img class="balloon" src="/images/balloons/balloon3.png">`,
  `<img class="balloon" src="/images/balloons/balloon4.png">`,
  `<img class="balloon" src="/images/balloons/balloon5.png">`,
  `<img class="balloon" src="/images/balloons/balloon6.png">`,
  `<img class="balloon" src="/images/balloons/balloon7.png">`,
  `<img class="balloon" src="/images/balloons/balloon8.png">`,
  `<img class="balloon" src="/images/balloons/balloon9.png">`,
  `<img class="balloon" src="/images/balloons/balloon10.png">`,
  ]


///theme switcher icons
const themes = [
`<svg viewBox="0 0 100 100" class="themesvg" width="125%" height="125%" style="position: relative; top:-5px; left:-4px" xmlns="http://w3.org"><defs><marker id="arrow" viewBox="0 0 10 10" refX="2" refY="5" markerWidth="4.6" markerHeight="4.6" orient="auto-start-reverse"><path d="M 0 1 L 8 5 L 0 9 z" fill="CurrentColor" /></marker></defs><g stroke="CurrentColor" stroke-width="5" fill="none" stroke-linecap="round"><path d="M 17.1 38 A 35 35 0 0 1 82.8 38" marker-end="url(#arrow)" /><path d="M 82.8 62 A 35 35 0 0 1 17.1 62" marker-end="url(#arrow)" /></g><text x="50"  y="62" font-family="Arial, Helvetica, sans-serif" font-size="36" font-weight="bold" text-anchor="middle" fill="CurrentColor">A</text></svg>`,
`<svg viewBox="0 0 24 24" class="themesvg" fill="none" width="90%" height="90%" style="position: relative; top:1.5px; left:0.3px" xmlns="http://www.w3.org/2000/svg"><g id="SVGRepo_bgCarrier" stroke-width="0"></g><g id="SVGRepo_tracerCarrier" stroke-linecap="round" stroke-linejoin="round"></g><g id="SVGRepo_iconCarrier"> <path d="M3.32031 11.6835C3.32031 16.6541 7.34975 20.6835 12.3203 20.6835C16.1075 20.6835 19.3483 18.3443 20.6768 15.032C19.6402 15.4486 18.5059 15.6834 17.3203 15.6834C12.3497 15.6834 8.32031 11.654 8.32031 6.68342C8.32031 5.50338 8.55165 4.36259 8.96453 3.32996C5.65605 4.66028 3.32031 7.89912 3.32031 11.6835Z" stroke="#c6d8dd" stroke-width="1.5" stroke-linecap="round" stroke-linejoin="round"></path> </g></svg>`,
`<svg viewBox="0 0 24 24" class="themesvg" fill="none" width="90%" height="90%" style="position: relative; top:1.5px; left:0.3px" xmlns="http://www.w3.org/2000/svg"><g id="SVGRepo_bgCarrier" stroke-width="0"></g><g id="SVGRepo_tracerCarrier" stroke-linecap="round" stroke-linejoin="round"></g><g id="SVGRepo_iconCarrier"> <circle cx="12" cy="12" r="5" stroke="#edf5fa" stroke-width="1.5"></circle> <path d="M12 2V4" stroke="#d5dde1" stroke-width="1.5" stroke-linecap="round"></path> <path d="M12 20V22" stroke="#eaf3f7" stroke-width="1.5" stroke-linecap="round"></path> <path d="M4 12L2 12" stroke="#e4f1f7" stroke-width="1.5" stroke-linecap="round"></path> <path d="M22 12L20 12" stroke="#dee8ed" stroke-width="1.5" stroke-linecap="round"></path> <path opacity="0.5" d="M19.7778 4.22266L17.5558 6.25424" stroke="#e7f1f6" stroke-width="1.5" stroke-linecap="round"></path> <path opacity="0.5" d="M4.22217 4.22266L6.44418 6.25424" stroke="#dae4e9" stroke-width="1.5" stroke-linecap="round"></path> <path opacity="0.5" d="M6.44434 17.5557L4.22211 19.7779" stroke="#e7eef1" stroke-width="1.5" stroke-linecap="round"></path> <path opacity="0.5" d="M19.7778 19.7773L17.5558 17.5551" stroke="#e2ebf0" stroke-width="1.5" stroke-linecap="round"></path> </g></svg>`
]


let tempCurr = 0
const theme = document.querySelector(".theme")
let themeCurr = 0
let themeCurrAuto = 0
const currentLang = "EN"
const mainTheme = document.querySelector(".maintheme")
const hero = document.querySelector(".hero")
const overlay = document.querySelector(".overlay")
let next = 0
const timeline = document.querySelector(".timeline")
const iconball = document.querySelectorAll(".balloonicon")[1]
const iconballAdd = document.querySelector(".ballooniconAdd")
const cards = document.querySelectorAll(".stagecard")
const balPlace = document.querySelector(".balplace")
const balPlaces = document.querySelectorAll(".balplace")
const balPic = document.querySelector(".balpic")
const balPics = document.querySelectorAll(".balpic")


///adding ballon poke function
function balloonPokeAdd() {
  let exptext = "exp"
  let expnum = 1
balPlaces.forEach((balp) => {
  let expfinal = exptext + expnum
  balp.insertAdjacentHTML("beforeend", 
`<div class="explosion ${expfinal}">
                    <span style="--x:160px; --y:-250px"></span>
                    <span style="--x:150px; --y:-200px"></span>
                    <span style="--x:-200px; --y:-180px"></span>
                    <span style="--x:-200px; --y:200px"></span>
                    <span style="--x:160px; --y:200px"></span>
                    <span style="--x:160px; --y:-150px"></span>
                    <span style="--x:160px; --y:-140px"></span>
                    <span style="--x:160px; --y:-210px"></span>
                    <span style="--x:120px; --y:-300px"></span>
                    <span style="--x:-250px; --y:-250px"></span>
                    <span style="--x:-55px; --y:-40px"></span>
                    <span style="--x:30px; --y:40px"></span>
                        </div>`
  )
expnum++})


///poke out balloons on desktop
balPics.forEach((balpic) => {
  
  balpic.addEventListener("click", (e) => {

  const rect = balpic.getBoundingClientRect()

    const x = e.clientX - rect.left
    const y = e.clientY - rect.top

    const cx = rect.width / 2
    const cy = rect.height / 2

    const radius = rect.width * 0.32

    const dist = Math.hypot(x - cx, y - cy)

    if(dist < radius){
       e.target.parentNode.classList.add("explode")
       balpic.style.visibility = "hidden"
       e.target.parentNode.classList.add("show")
       e.target.parentNode.firstElementChild.classList.add("viscirc")
       e.target.parentNode.parentNode.children[1].classList.add("viscirc")
      
       window.innerWidth > 1000 ? e.target.parentNode.children[1].classList.add("boxfall") : e.target.parentNode.children[1].classList.add("boxfallmob")

      const skillListWidth = e.target.parentNode.parentNode.children[2].getBoundingClientRect().width
      const skillCount = e.target.parentNode.parentNode.children[2].childElementCount

      const currentSkillBall = e.target.parentNode.children[3].getBoundingClientRect().left + e.target.parentNode.children[3].getBoundingClientRect().width / 2 
      

      ///Directs falling balls to appropriate skill icons
      if (window.innerWidth > 1000){
        for (let i = 3; i < skillCount + 3; i++) {
         
          const currentSkill = e.target.parentNode.parentNode.children[2].children[i - 3]
          const currentSkillPos = currentSkill.getBoundingClientRect().left + currentSkill.getBoundingClientRect().width / 2
          let finalX = ((currentSkillBall-currentSkillPos) ) * (-1) + "px"
          let finalXOnlyNum = (currentSkillBall-currentSkillPos) 
          
       const curveHeight =- Math.min(Math.abs(finalXOnlyNum) * 0.35, 180)
       e.target.parentNode.children[i].style.setProperty("--dx", `${finalX}`)
       e.target.parentNode.children[i].style.setProperty("--dy", "75px")
       e.target.parentNode.children[i].style.offsetPath = `path("M 0 0
       C ${finalXOnlyNum*0.6} ${curveHeight},
         ${finalXOnlyNum*0.7} ${curveHeight*0.6},
         ${finalXOnlyNum} 120")`  

          e.target.parentNode.children[i].classList.add("skillballAnimate")

          const startRotation = (Math.random() * 1080) + 360
          currentSkill.style.setProperty("--start-rotation", `${startRotation}deg`)
          currentSkill.classList.add("exactskillrevealed")
        }

        const lastChild = e.target.parentNode.children.length - 1

        
        e.target.parentNode.children[lastChild - 1].classList.add("broken1")
        e.target.parentNode.children[lastChild - 2].classList.add("broken2")
        e.target.parentNode.children[lastChild - 3].classList.add("broken3")
        }
    }
    
})
})
}

balloonPokeAdd()



///#1 place balloons to hero background
function ball(size, numOfBallMobile, numOfBall, satVal, briVal, fadeS, fadeE) {

const balloonEl  = "balloon" + size
const balloonElCl  = ".balloon" + size
if (size == 1 || size == 2){ 
balloons.forEach((element)=>{
mainTheme.insertAdjacentHTML("beforeend", element)
mainTheme.lastElementChild.classList.add(balloonEl)
})
}

let till = 0

window.innerWidth < 768 ? till = numOfBallMobile : till = numOfBall
if (window.innerWidth > 3000){
size == 1 ? till = 70 : null
size == 2 ? till = 30 : null
size == 3 ? till = 8 : null
size == 4 ? till = 2 : null
}
for (let i = 0; i < till; i++) {
   const random = Math.floor(Math.random() * 10)
mainTheme.insertAdjacentHTML("beforeend", balloons[random])
mainTheme.lastElementChild.classList.add(balloonEl)
}

const allBall = document.querySelectorAll(balloonElCl)
allBall.forEach(element => {
const randWidth = (Math.random() * (92 - 1) + 1).toFixed(1)
const randomWidth = randWidth + "vw"
let maxHeight = 0
parseFloat(randWidth) < 50 ? maxHeight = 38 : maxHeight = 55
const randHeight = Math.floor(Math.random() * maxHeight) + 5
const randomHeight = randHeight + "vh"
element.style.left = randomWidth
element.style.top = randomHeight

})


///constantly updating balloons shadow in the background
function updateXShadow(){

  if(themeCurr !== 1 && themeCurrAuto !== 1){

const fadeStart = fadeS
const fadeEnd = fadeE

document.querySelectorAll(balloonElCl).forEach((balloon)=>{
    const vw = balloon.getBoundingClientRect().left
    const xInVw = (vw / window.innerWidth) * 100

let t = 0

if (xInVw > fadeStart) {
    t = (xInVw - fadeStart) /
        (fadeEnd - fadeStart)

    t = Math.min(1, t)
}

const saturation = satVal  - t
const brightness =  briVal - t * 0.4
const opacity = 1.2 - t

balloon.style.filter =
`
saturate(${saturation})
brightness(${brightness})
`;

balloon.style.opacity = opacity;
}
)}
}

updateXShadow()
setInterval(updateXShadow, 100)


/// #2 adding balloons constantly to the screen
function addBalloon(){
  if(themeCurr !== 1 && themeCurrAuto !== 1){
const randomAdd = Math.floor(Math.random() * 10)
mainTheme.insertAdjacentHTML("beforeend", balloons[randomAdd])
mainTheme.lastChild.classList.add(balloonEl)
size == 4 ? mainTheme.lastChild.style.top = (Math.floor(Math.random() * 30) + 5) + "vh" : mainTheme.lastChild.style.top = (Math.floor(Math.random() * 40) + 5) + "vh"
window.innerWidth < 768 ? mainTheme.lastChild.style.left = "-8vw" : mainTheme.lastChild.style.left = "-5vw"
size == 3 ? mainTheme.lastChild.style.left = "-8vw" : null
size == 4 ? mainTheme.lastChild.style.left = "-20vw" : null
  }
}



size == 1 ? setInterval(addBalloon, 15000) : null
size == 2 ? setInterval(addBalloon, 20000) : null
if (window.innerWidth >= 768){
size == 3 ? setInterval(addBalloon, 85000) : null
}
if (window.innerWidth >= 768){
size == 4 ? setInterval(addBalloon, 150000) : null
}
}
///


///calling first balloonplacing function
ball(1, 18, 45, 1.4, 0.8, 70, 90)
ball(2, 5, 10, 1.3, 0.8, 80, 95)
ball(3, 1, 3, 1.1, 1.1, 90, 100)
ball(4, 0, 0, 1.2, 1.1, 100, 100)

stars()


/// #3 Placing stars to the hero background (night mode only)
function stars () {
    function createStars(){
        
    const star = document.createElement("div")
    star.classList.add("star")
    star.style.left = Math.random()*100 + "vw"
    star.style.top = Math.random()*50 + "vh"
    mainTheme.appendChild(star)
    }

    function createShootingStar() {
      
    const star = document.querySelector(".sh")
    star.classList.add("shooting-star")
    
    star.style.left = Math.random()*80 + 20 + "vw"
    star.style.top = Math.random()*25 + "vh"
}

function scheduleShootingStar() {
  
  createShootingStar()
  function removeStar() {document.querySelector(".sh").classList.remove("shooting-star")}
  next = 15000 + Math.random()*15000
    setTimeout(scheduleShootingStar, next)
    setTimeout(removeStar, 3000)
}
scheduleShootingStar()

let count = 0
   const inter =  setInterval(() => {
    count++
    createStars()
    count == 80 ? clearInterval(inter) : null
}, 1000)

}
///

  let scrollPos = window.scrollY;
  let targetHeight = (document.querySelector('.stonetrans').offsetHeight)
  let ratio = Math.min(scrollPos / targetHeight, 1)
  let ratioRev = 1 - ratio

/// Set parallax to hero and first main section
  function alignBackground(){
  mainTheme.style.setProperty('--scroll-ratio', 0)
  document.querySelector('.stonetrans').style.setProperty('--scroll-ratio', ratio)
  document.querySelector('.hero').style.setProperty('--scroll-ratio', ratio)
  }

window.addEventListener("resize", () => {
    updateBalloonLift()
})

window.addEventListener("scroll", () => {

  updateBalloonLift()
  updateTimelineGlow()



scrollPos = window.scrollY;

/// making balloons disappear when scrolling down (saving GPU capacity)
if (scrollPos >= 1500){
    document.querySelectorAll(".balloon").forEach((bal) => {
      bal.classList.add("ballnone")
    })}

else if (scrollPos < 1500){
    document.querySelectorAll(".balloon").forEach((bal) => {
     bal.classList.remove("ballnone")
    })}

targetHeight = (document.querySelector('.stonetrans').offsetHeight)
ratio = Math.min(scrollPos / targetHeight, 1)
ratioRev = 1 - ratio

  
  document.querySelector("html").dataset.theme !== "dark" ?  document.querySelector('.maintheme').style.setProperty('--scroll-ratio', ratio-0.3) : null
  document.querySelector('.stonetrans').style.setProperty('--scroll-ratio', ratio)
  document.querySelector('.hero').style.setProperty('--scroll-ratio', ratio)
  document.querySelector("html").dataset.theme == "dark" ? alignBackground() : null
 

  ///+navbar opacity
  const progress = scrollPos / 1200 
    document.documentElement.style.setProperty(
        "--nav-opacity", progress * 0.30
    )
})
///
updateBalloonLift()

let temmpCurr = 0
let codeCurr = 0
let sunrise = ""
let sunset = ""
let dayOrNight = ""


/// handling the main theme, originally based on current time
async function getWeatherData() {

const now = new Date()
const nowHours = now.getHours()
const nowMins = now.getMinutes()
const currentTimeInMins = (nowHours * 60) + nowMins
console.log(currentTimeInMins)

  const url = "https://api.open-meteo.com/v1/forecast?timezone=auto&latitude=47.497913&longitude=19.040236&current=temperature_2m,weather_code&daily=sunrise,sunset"
  try {
    const response = await fetch(url)
    const data = await response.json()
    tempCurr = Math.round(data.current.temperature_2m)
    codeCurr = data.current.weather_code
    sunrise = data.daily.sunrise[0].slice(-5)
    sunset = data.daily.sunset[0].slice(-5)
  const sunriseInMins = (parseInt(sunrise.slice(0,2)) * 60) + parseInt(sunrise.slice(3,5))
  const sunsetInMins = (parseInt(sunset.slice(0,2)) * 60) + parseInt(sunset.slice(3,5))
  const sunriseMin = sunriseInMins - 60
  const sunriseMax = sunriseInMins + 40
  const sunsetMin = sunsetInMins - 40
  const sunsetMax = sunsetInMins + 60

   function updateTime() {
            const now = new Date()
            const nowSecExcl = now.toLocaleTimeString('hu-HU', {
                hour: '2-digit',
                minute: '2-digit'
              })
            document.querySelector('.time').innerHTML = nowSecExcl
        }
        updateTime()
        setInterval(updateTime, 1000)

  /// setting the theme based on current time and sunrise/sunset times
  if (currentTimeInMins >= sunriseMin && currentTimeInMins <= sunriseMax || currentTimeInMins >= sunsetMin && currentTimeInMins <= sunsetMax){
    document.querySelector("html").dataset.theme = "transition"
    document.querySelector(".overlay").style.display = "block"
    document.querySelector(".degree").innerHTML = tempCurr + " °C"
  currentTimeInMins >= sunriseMin && currentTimeInMins <= sunriseMax ? document.querySelector(".icon").innerHTML = weatherMap[100].day.icon : document.querySelector(".icon").innerHTML = weatherMap[100].night.icon
  themeCurrAuto = 0
  mainTheme.style.setProperty('--scroll-ratio', ratio-0.3)
  document.querySelector('.stonetrans').style.setProperty('--scroll-ratio', ratio)
  document.querySelector('.hero').style.setProperty('--scroll-ratio', ratio)
}
  
else if(currentTimeInMins < sunriseMin || currentTimeInMins > sunsetMax){
  document.querySelector("html").dataset.theme = "dark"
  document.querySelector(".overlay").style.display = "none"
  document.querySelectorAll(".balloon").forEach((element)=>{element.style.opacity = "0"})
  document.querySelector(".degree").innerHTML = tempCurr + " °C"
  document.querySelector(".icon").innerHTML = weatherMap[codeCurr].night.icon
  themeCurrAuto = 1
  mainTheme.style.setProperty('--scroll-ratio', 0)
  document.querySelector('.stonetrans').style.setProperty('--scroll-ratio', ratio);
  document.querySelector('.hero').style.setProperty('--scroll-ratio', ratio);
}

else if(currentTimeInMins > sunriseMax || currentTimeInMins < sunsetMin){
      document.querySelector("html").dataset.theme = "light"
      document.querySelector(".overlay").style.display = "block"
      document.querySelector(".degree").innerHTML =  tempCurr + " °C"
      document.querySelector(".icon").innerHTML = weatherMap[codeCurr].day.icon
      themeCurrAuto = 2
      mainTheme.style.setProperty('--scroll-ratio', ratio-0.3)
  document.querySelector('.stonetrans').style.setProperty('--scroll-ratio', ratio)
  document.querySelector('.hero').style.setProperty('--scroll-ratio', ratio)
}

  } catch (error) {
    console.error('Failed to fetch weather:', error)
  }
}
getWeatherData()



theme.addEventListener("click", ()=>{

scrollPos = window.scrollY
targetHeight = (document.querySelector('.stonetrans').offsetHeight)  // Pontosan az első szekció magassága
ratio = Math.min(scrollPos / targetHeight, 1)
ratioRev = 1 - ratio
  
  document.querySelector(".themesvg").remove()

 if (themeCurr == 0){
  theme.insertAdjacentHTML("afterbegin", themes[1])
  document.querySelector("html").dataset.theme = "dark"
  document.querySelector(".overlay").style.display = "none"
  document.querySelector(".degree").innerHTML = tempCurr + " °C"
  document.querySelectorAll(".balloon").forEach((element)=>{element.style.opacity = "0"})
  themeCurr = 1
  themeCurrAuto = 1
  mainTheme.style.setProperty('--scroll-ratio', 0)
  document.querySelector('.stonetrans').style.setProperty('--scroll-ratio', ratio)
  document.querySelector('.hero').style.setProperty('--scroll-ratio', ratio)
 }
 
 else if(themeCurr == 1){
   theme.insertAdjacentHTML("afterbegin", themes[2])
   document.querySelector("html").dataset.theme = "light"
   document.querySelector(".overlay").style.display = "block"
   document.querySelector(".degree").innerHTML =  tempCurr + " °C"
   document.querySelectorAll(".balloon").forEach((element)=>{element.style.opacity = "0.8"})
   themeCurr = 2
   themeCurrAuto = 2
   alignBackground()
 }
 else if(themeCurr == 2){
  theme.insertAdjacentHTML("afterbegin", themes[0])
  getWeatherData()
  themeCurr = 0
  themeCurrAuto = 0
 }
})


///managing currently active navbar highlighting
const navObserver = new IntersectionObserver(
        entries => {entries.forEach(entry => {
                  if (!entry.isIntersecting){
                    document.querySelectorAll(".aelement").forEach(link =>link.classList.remove("active"))
                  }
                  
                  else{
                  const id = entry.target.id

                document.querySelectorAll(".aelement").forEach(link =>link.classList.remove("active"))
                document.querySelector(`[href="#${id}"]`)?.classList.add("active")
                  }
})
        },
        {threshold: 0.45}
    )

///managing the longer "projects" section navbar highlighting
    const longObserver = new IntersectionObserver((entries) => {
  entries.forEach(entry => {
    const sectionId = entry.target.getAttribute('data-section');
    const isTopTrigger = entry.target.classList.contains('trigger-top')

    if (entry.isIntersecting) {
      document.querySelectorAll(".aelement").forEach(link =>link.classList.remove("active"))
                document.querySelector(`[href="#projects"]`)?.classList.add("active")
    } else {
   
      if (isTopTrigger && window.scrollY < entry.boundingClientRect.top) {
     
        document.querySelectorAll(".aelement").forEach(link =>link.classList.remove("active"))
      }
    }
  });
}, {root: null,

  rootMargin: "-30% 0px -50% 0px", 
  threshold: 1.0})
    
const sections = document.querySelectorAll("section");
sections.forEach(section => navObserver.observe(section))

const longsection = document.querySelectorAll('.long-trigger')
longsection.forEach(trigger => {longObserver.observe(trigger)})

///managing the delayed text in skills section.
const observer = new IntersectionObserver((entries) => {
  const entry = entries[0];

  if (entry.isIntersecting) {
    setTimeout(() => {
      entry.target.classList.add("visible");
    }, 3000);

    observer.unobserve(entry.target);
  }
});

observer.observe(document.querySelector(".poke"));


///#4 handling balloon icon lifting at experience section
function updateBalloonLift() {

    const rect = timeline.getBoundingClientRect()

    const center = window.innerHeight / 2

    if (rect.top >= center) {
      iconball.style.display = "block"
      iconballAdd.style.display = "none"
      iconball.classList.remove("balloonfixed")
      iconball.classList.remove("balloonbottom")
      iconball.classList.add("balloontop")
    }
    else if (rect.top - 10 <= center && rect.bottom + 10 >= center) {
      iconball.classList.remove("balloontop")
      iconball.classList.remove("balloonbottom")
      iconball.style.display = "none"
      iconballAdd.style.display = "block"
    }
    else {
     iconball.style.display = "block"
     iconballAdd.style.display = "none"
     iconball.classList.remove("balloonfixed")
     iconball.classList.remove("balloontop")
     iconball.classList.add("balloonbottom")
    }
}


///#5 updates glow effect to experience section
function updateTimelineGlow() {

  const screenCenter = window.innerHeight / 2

  cards.forEach(card => {

    const rect = card.getBoundingClientRect()
    const cardCenter = rect.top + rect.height / 2

    const distance = Math.abs(screenCenter - cardCenter)
    const maxDistance = 150;

    const glow = Math.max(0, (1 - distance / maxDistance))

    card.style.setProperty("--glow", glow.toFixed(3))
})
}
///

  const stoneTrans = document.querySelector(".stonetrans")
  const firstSec = document.querySelector("section")
  const stripe1 = document.querySelector("#stripe1")
  const stripe2 = document.querySelector("#stripe2")
  const stripe3 = document.querySelector("#stripe3")
  const mobilenav = document.querySelector(".mobilemainnav")


///#6 handling mobile navbar hamburger closer icon
document.querySelector(".mobnav").addEventListener("click", () => {

  if(stripe1.classList.contains("closed1")){
  document.querySelector(".mobilnavActive").style.opacity = "0"
  function lating (){mobilenav.classList.remove("mobilnavActive")
  stripe1.classList.remove("closed1")
  stripe2.classList.remove("closed2")
  stripe3.classList.remove("closed3")}
     setTimeout(lating, 50)
  }
  else{
  mobilenav.classList.add("mobilnavActive")
  stripe1.classList.add("closed1")
  stripe2.classList.add("closed2")
  stripe3.classList.add("closed3")
   function lating (){document.querySelector(".mobilnavActive").style.opacity = "1"}
     setTimeout(lating, 50)
  }
})

  document.querySelectorAll(".mobel").forEach(element => {element.addEventListener("click" , () => {
  document.querySelector(".mobilnavActive").style.opacity = "0"
  mobilenav.classList.remove("mobilnavActive")
  stripe1.classList.remove("closed1")
  stripe2.classList.remove("closed2")
  stripe3.classList.remove("closed3")})

})

///#7 handling projectcards hover on mobile. Gets activated by touch.
const projectcards = document.querySelectorAll(".projectcard")

if (window.innerWidth < 768){
    document.querySelectorAll(".descrip").forEach((proj) => {proj.style.opacity = "0"})
    document.querySelectorAll(".blurrer").forEach((blur) => {blur.style.opacity = "0"})


    
projectcards.forEach((pcard)=>{
  pcard.addEventListener("click", (e)=>{
    let index = ""
    
     const clickedDiv = [...projectcards].find(div => div.contains(e.target))
     if (clickedDiv) {
         index = [...projectcards].indexOf(clickedDiv)}

    if (!pcard.classList.contains("projectcard-mobhover")) {
    pcard.classList.add("projectcard-mobhover")
    document.querySelectorAll(".descrip")[index].style.opacity = "1"
    document.querySelectorAll(".blurrer")[index].style.opacity = "1"
    }
    else{
      pcard.classList.remove("projectcard-mobhover")
      document.querySelectorAll(".descrip")[index].style.opacity = "0"
      document.querySelectorAll(".blurrer")[index].style.opacity = "0"
    }
  })
})
}

///8 highlighting contact form brackets
const contInputs = document.querySelectorAll(".continput")
document.addEventListener("click", (event) => {
 if (event.target.closest(".continput")
  ){
!event.target.classList.contains("continput-clicked") ? contInputs.forEach((continput) => {continput.classList.remove("continput-clicked")}) : null
!event.target.classList.contains("continput-clicked") ? event.target.classList.add("continput-clicked") : null
 }
 else{
  contInputs.forEach((continput) => {
    continput.classList.remove("continput-clicked")
  })
}
})

emailjs.init({
  publicKey: "yXj243ahB8rOe0RFy",
  limitRate: {
    id: "portfolio-contact",
    throttle: 60000
  }
})
  const nameInp = document.querySelector('.continput-name')
  const emailInp = document.querySelector('.continput-email')
  const subjectInp = document.querySelector('.continput-subject')
  const messageInp = document.querySelector('.continput-text')
  const error1 = document.querySelector('.errinp1')
  const error2 = document.querySelector('.errinp2')

function handleFormSubmit(event) {
  let validator = [false, false, false, false]

  nameInp.value !== "" ? validator[0] = true : nameInp.style.border = "1px solid red"
  emailInp.value == "" ? emailInp.style.border = "1px solid red" : null
  subjectInp.value !== "" ? validator[2] = true : subjectInp.style.border = "1px solid red"
  messageInp.value !== "" ? validator[3] = true : messageInp.style.border = "1px solid red"

  function validateEmail(email) {
    const regex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/
    return regex.test(email) ///returns true if format is email
  }
  validateEmail(emailInp.value) ? validator[1] = true : null


  if (validator.includes(false)){

  event.preventDefault()


  if (validator[1] == false){
  error1.style.visibility = "visible"
  }

  else{
  error1.style.visibility = "hidden"
  error2.style.visibility = "visible"
  }
}


else{


 const templateParams = {
            from_name: nameInp.value,
            reply_to: emailInp.value,
            subject: subjectInp.value,
            message: messageInp.value
        }
        emailjs.send('service_x06sq7l', 'template_tobvr0p', templateParams)
            .then(function(response) {
                alert('Message sent succesfully!')
                
             nameInp.value = ""
             nameInp.style.border = "none"
             emailInp.value = ""
             emailInp.style.border = "none"
             subjectInp.value = ""
             subjectInp.style.border = "none"
             messageInp.value = ""
             messageInp.style.border = "none"

             errinp.style.visibility = "none"
             
            }, function(error) {
                alert('Unexpected error. Please try to contact via email.')
            })
          }
          }
    document.querySelector('.messager').addEventListener('click', handleFormSubmit)





///#8b683f eredeti barna