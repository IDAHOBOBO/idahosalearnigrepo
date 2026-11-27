
//const fetchApi =  "https://api.weatherapi.com/v1/current.json?key=4383bcf9f5784d19b66122623262411&q=Toronto"


const searchBtn = document.getElementById("search-btn")
const getCity = document.getElementById("city-input")


const widget = document.getElementById("weather-widget")
const weatherBtn = document.getElementById("get-weather")

function loadWeatherWidget () {
    weatherBtn.innerHTML = `<p class="status-msg">Detecting your location</p>`;
   // weatherBtn.style.textDecorationColor = 'black'

    if (!navigator.geolocation) {
        showError("Browser does not support Geolocation");
        return
    }


    
    navigator.geolocation.getCurrentPosition(
        async (position) => {
            const {latitude, longitude} = position.coords


            try {
                const apiUrl = `https://api.weatherapi.com/v1/current.json?key=4383bcf9f5784d19b66122623262411&q=${latitude},${longitude}%aqi=no`
                const response = await fetch(apiUrl)
                const urlData = await response.json()

                if (!response.ok) {
                    throw new Error("Failed to fetch Weather")
                }

                const {name, region, country} = urlData.location
                const {temp_c, humidity, wind_kph, condition} = urlData.current
                const iconUrl = `https:${condition.icon}`

                widget.innerHTML = `
              <div class="weather-location">📍 ${name}, ${region || country}</div>
              <div class="weather-main">
                <img class="weather-icon" src="${iconUrl}" alt="${condition.text}" />
                <div class="weather-temp">${Math.round(temp_c)}°C</div>
              </div>
              <div class="weather-condition">${condition.text}</div>
              <div class="weather-details">
                <span>💧 Humidity: ${humidity}%</span>
                <span>💨 Wind: ${Math.round(wind_kph)} km/h</span>
              </div>
              <button class="refresh-link" onclick="loadWeatherWidget()">Refresh</button>
            `;
            } catch (err) {
                showError("unable to fetch weather right now")
            }
        },
    )
}

console.log(loadWeatherWidget)

weatherBtn.addEventListener("click", loadWeatherWidget)



const getApiData = async (city) => {
const fetchApi =  `https://api.weatherapi.com/v1/current.json?key=4383bcf9f5784d19b66122623262411&q=${city}`
    try {
        const response = await fetch(fetchApi)
        if (!response.ok) throw new Error('Location Not Found')

        const weather = await response.json()
        console.log(weather)

        
    document.getElementById("city-name").textContent = `${weather.location.name}, ${weather.location.country}`
    document.getElementById("temperature").textContent = `${weather.current.temp_c} °C`
    document.getElementById("description").textContent = weather.current.condition.text
    } catch (err) {
        console.log(err)
    }
}
console.log(getApiData())



const handleSearch = (e) => {
    e.preventDefault()
    const city = getCity.value.trim()
    if (city) {
        getApiData(city)
        getCity.value = ""
    }
}

searchBtn.addEventListener("click", handleSearch)

getCity.addEventListener("keydown", (e) => {
    if (e.key === "Enter") {
        handleSearch(e)
    }
})

