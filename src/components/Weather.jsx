import React, { useEffect, useState } from 'react'
import './weather.css'
import wind from '../assets/wind.png'
import humidity from '../assets/humidity.png'

export default function Weather() {

    const [city, setCity] = useState("London");
    const [weatherData, setweatherData] = useState(null);

    const all_icon = {
        "01d": 'https://openweathermap.org/img/wn/01d@2x.png',
        "02d": 'https://openweathermap.org/img/wn/02d@2x.png',
        "03d": 'https://openweathermap.org/img/wn/03d@2x.png',
        "04d": 'https://openweathermap.org/img/wn/04d@2x.png',
        "09d": 'https://openweathermap.org/img/wn/09d@2x.png',
        "10d": 'https://openweathermap.org/img/wn/10d@2x.png',
        "11d": 'https://openweathermap.org/img/wn/11d@2x.png',
        "13d": 'https://openweathermap.org/img/wn/13d@2x.png',
        "50d": 'https://openweathermap.org/img/wn/50d@2x.png'
    }

    const handleSearch = () => {
        if (city.trim() !== "") {
            search(city);
        }
    };

    const search = async (city) => {
        try {
            const url = `https://api.openweathermap.org/data/2.5/weather?q=${city}&units=metric&appid=${import.meta.env.VITE_APP_ID}`
            const response = await fetch(url);
            const data = await response.json();

            if (data.cod !== 200) {
                alert("City not found");
                return;
            }

            const icon = all_icon[data.weather[0].icon] || all_icon["01d"];

            setweatherData({
                humidity: data.main.humidity,
                windSpeed: data.wind.speed,
                temperature: Math.floor(data.main.temp),
                location: data.name,
                icon: icon
            })
        }
        catch (error) {
            console.error("Error fetching weather data:", error);
        }
    }

    useEffect(() => {
        if (city.trim() !== "") {
            search(city);
        }
    }, []);

    return (
        <div className='weather'>
            <div className="search">
                <input
                    type="text"
                    placeholder='Search City'
                    value={city}
                    onChange={(e) => setCity(e.target.value)}
                    onKeyDown={(e) => e.key === "Enter" && handleSearch()} // ✅ Enter key
                />
                <button type='button' onClick={handleSearch}>Search</button>
            </div>

            {weatherData && (
                <>
                    <img src={weatherData.icon} alt="" className="weather_img" />
                    <p className='temperature'>{weatherData.temperature}°c</p>
                    <p className='city'>{weatherData.location}</p>

                    <div className="weather_data">
                        <div className="col">
                            <img src={humidity} alt="" width={45} height={45} />
                            <div>
                                <p>{weatherData.humidity}%</p>
                                <span>Humidity</span>
                            </div>
                        </div>

                        <div className="col">
                            <img src={wind} alt="" width={45} height={45} />
                            <div>
                                <p>{weatherData.windSpeed} Km/h</p>
                                <span>Wind Speed</span>
                            </div>
                        </div>
                    </div>
                </>
            )}
        </div>
    )
}
