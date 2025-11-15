import React from "react";
import { API_KEY } from "@env";

console.log(API_KEY);

async function getCoordinates(city) {
    const response = await fetch(`https://api.openweathermap.org/geo/1.0/direct?q=${city}&limit=1&appid=${API_KEY}`);
    return await response.json();
}

async function getWeather(lat, lon) {
    const response = await fetch(
        `https://api.openweathermap.org/data/2.5/weather?lat=${lat}&lon=${lon}&appid=${API_KEY}`
    );
    return await response.json();
}

export { getCoordinates, getWeather };
