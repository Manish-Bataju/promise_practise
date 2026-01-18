//This is the mission to launch the rocket.

const isClear = true;
const isFuelFull = true;
const astronaut = "manish"
const rocket = "Starship-2"

function checkWeatherCondition(){
return new Promise ((resolve, reject)=>{
    setTimeout(()=>{
        isClear
        ? resolve("Weather is clear. Check other settings")
        : reject("Weather is not clear, Postponed")
        }, 1000)
    })
}

function prepareFuel(isFuelFull){
    return new Promise((resolve, reject) => {
     setTimeout(() => {
      isFuelFull
      ? resolve("Fuel is full and ready to leave")
      :reject("fuel is not full yet, still filling")
     }, 1000)
    })
}

function launchMission(astronaut, rocket){
    return new Promise ((resolve, reject) => {
        setTimeout(() => {
         astronaut && rocket
         ? resolve(`astronaut ${astronaut} and rocket ${rocket} are ready for takeoff`)
         : reject(`astronaut ${astronaut} or the spaceship is not ready`)
        }, 0)
    })
}

//sketching the flow now...
checkWeatherCondition(isClear)
.then((weatherStatus) => {
 console.log(weatherStatus)
 return prepareFuel(isFuelFull)
})
.then((fuelStatus) => {
 console.log(fuelStatus)
 return launchMission(astronaut, rocket)
})
.then((launchStatus) => {
 console.log(launchStatus)
})
.catch(err => console.log(err))