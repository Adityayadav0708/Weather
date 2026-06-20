import { useState,useRef,useEffect } from 'react'

import './App.css'

function App() {
// lazy initialization to load last searched city
const [city, setCity] = useState(() => {
  return localStorage.getItem("lastCity") || "";
});
const [weather, setWeather] = useState(null);
// loading state while fetching weather data
const [loading, setLoading] = useState(false);

// search history stored in localStorage
const [history, setHistory] = useState(() => {
  return JSON.parse(localStorage.getItem("history")) || [];
});
const [darkMode, setDarkMode] = useState(() => {
  return JSON.parse(localStorage.getItem("darkMode")) || false;
});
useEffect(() => {
  localStorage.setItem("darkMode", JSON.stringify(darkMode));
}, [darkMode]);

const inputRef = useRef(null);
// focus input when component loads
useEffect(() => {
  inputRef.current.focus();
}, []);

 // async allow you to use await


async function searchWeather() {
if (city.trim() === "") return;//kuch enter agr nhi kiya then stopfun


  const API_KEY="619de2d9407da8984450efdb07b54903" // key lo phele h
   const url = `https://api.openweathermap.org/data/2.5/weather?q=${city}&appid=${API_KEY}&units=metric`;// url connect with internet or weaher
  setLoading(true); // set loading to true when we start fetching data

   const response= await fetch(url) //send req to weather server
  const data=await response.json() //conv json to javasc obj 


  setLoading(false); // API response received, set loading to false

if (data.cod !== 200) {
  setLoading(false); // stop loading
  alert(data.message);
  setWeather(null);
  return;
}
  console.log(data);
  setWeather(data);
  // save last searched city
localStorage.setItem("lastCity", city);

const newHistory = [city, ...history];
setHistory(newHistory);

localStorage.setItem(
  "history",
  JSON.stringify(newHistory)
);


}


// curent location 
//feature


 async function getCurrentLocationWeather(){
if (!navigator.geolocation) {
    alert("Geolocation is not supported.");
    return;

}
navigator.geolocation.getCurrentPosition( //two callback function success and error

//first callback function success

async(position)=>{
  const lat=position.coords.latitude;
  const lon=position.coords.longitude;


  const API_KEY="619de2d9407da8984450efdb07b54903" 
const url =`https://api.openweathermap.org/data/2.5/weather?lat=${lat}&lon=${lon}&appid=${API_KEY}&units=metric`;
setLoading(true);
const response=await fetch(url);
const data =await response.json();// conv json to javasc obj
setLoading(false);

if(data.cod !== 200){

  alert(data.message);
  setWeather(null);
  return;
}
setWeather(data)
},


//second call back
(error)=>{
  alert("Location permission denied ");
}
)
}
 



 // 5 day frocast
 const [forecast, setForecast] = useState([]);
 async function getForecast(){
  
const API_KEY = "619de2d9407da8984450efdb07b54903";
const url =`https://api.openweathermap.org/data/2.5/forecast?q=${city}&appid=${API_KEY}&units=metric`;
setLoading(true);
const response=await fetch(url);
const   data=await response.json();
setLoading(false);


if(data.cod !=="200"){
  alert (data.message);
  return;
}
setForecast(data.list);



 }
 //filter on the basis of 12 pm
 const dailyForecast = forecast.filter((item) =>
  item.dt_txt.includes("12:00:00")
);

return (



   <div className={darkMode ? "dark app-container" : "light app-container"}>

     <div className="theme-toggle-container">
       <button onClick={() => setDarkMode(!darkMode)} className="theme-toggle-btn">
         {darkMode ? "☀ Light Mode" : "🌙 Dark Mode"}
       </button>
     </div>

     <div className="weather-dashboard">
       <h1 className="app-title">Weather App</h1>
       
       <div className="search-card">
         <div className="search-bar">
           <input
           ref={inputRef}  // attach ref to input field focus kr dega even after clicking on search button
           type="text" placeholder="Enter city name" value={city}
            onChange={(e)=>setCity(e.target.value)}
               onKeyDown={(e)=> {if(e.key==="Enter") 
               {searchWeather()}}} className="search-input" />
          
           <button onClick={searchWeather} className="btn-search">Search</button>
         </div>
         <p className="city-label">City: {city}</p>


         <div className="action-buttons">
           {/* // current location button */}

           <button onClick={getCurrentLocationWeather} className="btn-action btn-location">
             📍 Current Location
           </button>


           <button onClick={getForecast} className="btn-action btn-forecast">
             5 Day Forecast
           </button>
         </div>
       </div>

       <div className="dashboard-grid">
         <div className="history-card">
           <h3>Recent Searches</h3>

           <ul className="history-list">
             {history.map((item, index) => (
               <li key={index} className="history-item" onClick={() => setCity(item)}>{item}</li>
             ))}
           </ul>
         </div>

         <div className="weather-display-area">
           {/* display */}
           {/* show loading while fetching weather */}
           {loading && (
             <div className="spinner"></div>
           )}



           {weather && (  //initally weather is null so it will not display anything but when we search then it will display the data

             <div className="weather-card">
               <div className="weather-card-header">
                 {/* Weather icon from OpenWeather API */}
                 <img


                   src={`https://openweathermap.org/img/wn/${weather.weather[0].icon}@2x.png`}
                   alt={weather.weather[0].description}
                   className="weather-card-icon"

                 />
                 <div className="weather-card-title-group">
                   <h2 className="weather-card-city">{weather.name}</h2>
                   <p className="weather-card-condition">{weather.weather[0].main}</p>
                 </div>
               </div>

               <div className="weather-card-body">
                 <div className="weather-grid-item temp-highlight">
                   <span className="weather-grid-val temp-val">{weather.main.temp}°C</span>
                   <span className="weather-grid-label">Temperature</span>
                 </div>

                 <div className="weather-grid-item">
                   <span className="weather-grid-val">{weather.main.humidity}%</span>
                   <span className="weather-grid-label">Humidity</span>
                 </div>

                 <div className="weather-grid-item">
                   <span className="weather-grid-val">{weather.wind.speed} m/s</span>
                   <span className="weather-grid-label">Wind Speed</span>
                 </div>

                 <div className="weather-grid-item">
                   <span className="weather-grid-val">{weather.main.feels_like}°C</span>
                   <span className="weather-grid-label">Feel like</span>
                 </div>
               </div>
             </div>



           )}
         </div>
       </div>


       {/* this will give all 40 forcast in 3 hr gap for each dau */}


       {/* {forecast.map((item, index) => (
         <div key={index}>
           <p>{item.dt_txt}</p>
           <p>{item.main.temp}°C</p>
           <p>{item.weather[0].main}</p>

           <img
             src={`https://openweathermap.org/img/wn/${item.weather[0].icon}@2x.png`}
             alt="forecast"
           />
         </div>
       ))} */}

       {dailyForecast.length > 0 && (
         <div className="forecast-card-wrapper">
           <h3 className="forecast-title">5 Day Forecast</h3>
           <div className="forecast-grid">
             {dailyForecast.map((item, index) => (
               <div key={index} className="forecast-card-item">
                 <p className="forecast-date">{new Date(item.dt_txt).toLocaleDateString(undefined, { weekday: 'short', month: 'short', day: 'numeric' })}</p>
                 <img
                   src={`https://openweathermap.org/img/wn/${item.weather[0].icon}@2x.png`}
                   alt="forecast"
                   className="forecast-icon"
                 />
                 <p className="forecast-temp">{item.main.temp}°C</p>
                 <p className="forecast-desc">{item.weather[0].main}</p>
               </div>
               // forecast card instred of 40 only basrd on 12 am card change every 3 hrs 
             ))}
           </div>
         </div>
       )}
     </div>

   </div>
   
  );
}

export default App
