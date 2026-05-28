const inputBox = document.querySelector(".input-box");
const searchBtn = document.getElementById("searchBtn");
const weatherIcon = document.querySelector(".weather-image");
const temperature = document.querySelector(".temperature");
const description = document.querySelector(".description");
const humidity = document.getElementById("humidity");
const windSpeed = document.getElementById("wind-speed");
const locationNotFound = document.querySelector(".location-not-found");
const weatherBody = document.querySelector(".weather-body");
async function checkWeather(location) {
    const apiKey = "419f7eb10d04824d2ac361c57281b1f0";
    const url =`https://api.openweathermap.org/data/2.5/weather?q=${location}&appid=${apiKey}&units=metric`;
    const response = await fetch(url);
    const weatherData = await response.json();
    if (weatherData.cod === "404") {
        locationNotFound.style.display = "flex";
        weatherBody.style.display = "none";
        console.log("Location Not Found");
        return;
    }
    locationNotFound.style.display = "none";
    weatherBody.style.display = "flex";
     temperature.innerHTML =
        `${Math.round(weatherData.main.temp)}<sup>°C</sup>`;

    description.innerHTML =
        weatherData.weather[0].description;

    humidity.innerHTML =
        `${weatherData.main.humidity}%`;

    windSpeed.innerHTML =
        `${Math.round(weatherData.wind.speed * 3.6)} Km/H`;
    switch (weatherData.weather[0].main) { 
        case "Sunny": weatherIcon.src = "https://cdn-icons-png.flaticon.com/512/1838/1838979.png"; 
        break; 
        case "Mist": weatherIcon.src = "https://cdn-icons-png.flaticon.com/512/1197/1197102.png"; 
        break; 
        case "Rain": weatherIcon.src = "https://cdn-icons-png.flaticon.com/512/11654/11654227.png"; 
        break; 
        case "Snow": weatherIcon.src = "https://cdn-icons-png.flaticon.com/512/6635/6635320.png"; 
        break; }
}
searchBtn.addEventListener("click", () => {
    checkWeather(inputBox.value);
});
inputBox.addEventListener("keydown", (event) => {

    if (event.key === "Enter") {

        checkWeather(inputBox.value);

    }

});

