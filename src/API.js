
async function getWeather(wlocation){
   
    const response = await fetch(`https://weather.visualcrossing.com/VisualCrossingWebServices/rest/services/timeline/${wlocation}?unitGroup=us&key=MM8RQAD3SWSLWJVE82FRTQ8CY&contentType=json`)
    if (!response.ok){
        throw Error(`http error! Status:${response.status}`)
    }
    const locationData = await response.json();
    return locationData;
 
  
}

async function showWeather(wlocation){
  const data = await getWeather(wlocation)
  const { datetime, temp, tempmax, tempmin, conditions} = data.days[0]
  const { timezone, address} = data;
  const { datetime: time } = data.currentConditions
  console.log(datetime, temp, tempmax, tempmin, conditions)
  console.log(timezone, address)
  console.log(time)
  return {datetime, time, timezone, address, temp, tempmax, tempmin, conditions};
}


class Weather{
    constructor(datetime, time, timezone, address, temp, tempmax, tempmin, conditions){
        this.datetime = datetime
        this.time = time
        this.timezone = timezone
        this.address = address
        this.temp = temp
        this.tempmax = tempmax
        this.tempmin = tempmin
        this.conditions = conditions
    }

    createCard(){
        const datetimeCard = document.createElement("div")
        datetimeCard.textContent = `Date: ${this.datetime}`

        const timeCard = document.createElement("div")
        TimeCard.textContent = `${this.time}`

        const timezoneCard = document.createElement("div")
        timezoneCard.textContent = `${this.timezone}`

        const addressCard = document.createElement("div")
        addressCard.textContent = `${this.address}`

        const tempCard = document.createElement("div")
        tempCard.textContent = `${this.temp}`

        const tempminCard = document.createElement("div")
        tempminCard.textContent = `${this.tempmin}`

        const tempmaxCard = document.createElement("div")
        tempmaxCard.textContent = `${this.tempmax}`

        const conditionsCard = document.createElement("div")
        conditionsCard.textContent = `${this.conditions}`


        const weatherInfo = document.querySelector("#weatherInfo")
        weatherInfo.textContent = "";
    weatherInfo.append(datetimeCard, TimeCard, timezoneCard, addressCard, tempCard, tempminCard, tempmaxCard, conditionsCard)
        
    }

    
}

async function displayWeather(){
    try{
 const wlocation = document.querySelector("#weatherLocation").value;
        if (!wlocation) return;
    const newWeather = await showWeather(wlocation)
    const {datetime, time, timezone, address, temp, tempmax, tempmin, conditions} = newWeather;
    const weatherForecast = new Weather(datetime, time, timezone, address, temp, tempmax, tempmin, conditions)
    weatherForecast.createCard();
    document.querySelector("#weatherLocation").value = "";
    }
       catch(error){
        console.error("Fetch failed:", error.message)
        alert("Could not fetch weather, please check location and try again!")
       }
    }  

export function setUpsearchBtn(){
const searchBtn = document.querySelector("#searchBtn")
searchBtn.addEventListener("click", (displayWeather))
}