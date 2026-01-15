const apiKey = "5307c8065e60a1322e03c4106e8f2e59";

const defaultCity = "Mumbai";
const cities = ["Delhi","London","New York","Tokyo","Paris","Sydney","Dubai","Singapore","Berlin","Rome","Toronto","Bangkok","Seoul","Moscow","Beijing"];

const tempEl = document.getElementById("temp");
const cityEl = document.getElementById("cityName");
const condEl = document.getElementById("condition");
const iconEl = document.getElementById("icon");
const input = document.getElementById("cityInput");
const carousel = document.getElementById("carousel");

/* Fetch weather */
function fetchWeather(city){
    fetch(`https://api.openweathermap.org/data/2.5/weather?q=${city}&appid=${apiKey}&units=metric`)
    .then(res=>res.json())
    .then(data=>{
        if(Number(data.cod)!==200) return;
        updateUI(data);
    });
}

/* Update main card */
function updateUI(data){
    tempEl.innerHTML = Math.round(data.main.temp) + "°C";
    cityEl.innerHTML = data.name;
    condEl.innerHTML = data.weather[0].main;
    iconEl.src = `https://openweathermap.org/img/wn/${data.weather[0].icon}@2x.png`;

    changeBackground(data.weather[0].main.toLowerCase());
}

/* Change background + animation */
function changeBackground(condition){
    document.body.className="";
    if(condition.includes("rain")){
        document.body.classList.add("rainy");
    }
    else if(condition.includes("snow")){
        document.body.classList.add("snowy");
    }
    else if(condition.includes("cloud")){
        document.body.classList.add("cloudy");
    }
    else if(condition.includes("clear") || condition.includes("sunny")){
        document.body.classList.add("sunny");
    }
    else{
        document.body.classList.add("normal");
    }
}

/* Search */
function searchCity(){
    const city = input.value.trim();
    if(city) fetchWeather(city);
    input.value="";
}

/* Load carousel */
function loadCarousel(){
    cities.forEach(city=>{
        fetch(`https://api.openweathermap.org/data/2.5/weather?q=${city}&appid=${apiKey}&units=metric`)
        .then(res=>res.json())
        .then(data=>{
            if(Number(data.cod)!==200) return;

            const card=document.createElement("div");
            card.className="cityCard";
            card.innerHTML=`
                <img src="https://openweathermap.org/img/wn/${data.weather[0].icon}@2x.png">
                <p>${data.name}</p>
                <p>${Math.round(data.main.temp)}°C</p>
            `;
            card.onclick=()=>updateUI(data);
            carousel.appendChild(card);
        });
    });
}

/* Init */
fetchWeather(defaultCity);
loadCarousel();
