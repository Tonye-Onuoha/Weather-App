# 🌦️ React Native Weather App

![React Native](https://img.shields.io/badge/React%20Native-20232A?style=for-the-badge&logo=react&logoColor=61DAFB)
![Expo](https://img.shields.io/badge/Expo-000020?style=for-the-badge&logo=expo&logoColor=white)
![JavaScript](https://img.shields.io/badge/JavaScript-F7DF1E?style=for-the-badge&logo=javascript&logoColor=000)
![OpenWeatherMap](https://img.shields.io/badge/OpenWeatherMap-FF8C00?style=for-the-badge&logo=icloud&logoColor=white)
![Mobile App](https://img.shields.io/badge/Mobile%20App-React%20Native-blue?style=for-the-badge)

A simple and intuitive **Weather App** built using **React Native** and **Expo**.
This application allows users to search for any city and instantly view its **current weather conditions**, powered by
the **OpenWeatherMap API**.

---

## 📋 Table of Contents

-   [Overview](#overview)
-   [Features](#features)
-   [How It Works](#how-it-works)
-   [Tech Stack](#tech-stack)
-   [Screenshots](#screenshots)
-   [Author](#author)

---

## 📖 Overview

This project is a **React Native + Expo** mobile application that fetches and displays real-time weather data.
Users can enter the name of any city, and the app retrieves the corresponding **location coordinates** and **current
weather details** using the **OpenWeatherMap API**.

---

## ✨ Features

-   🔍 **Search for any city**
-   📍 Fetch **latitude and longitude** automatically
-   🌡️ Display **current weather info**, including:
    -   Temperature
    -   Weather description
    -   Other useful details (humidity, wind, etc. — depending on your implementation)
-   ⚡ Fast and responsive UI
-   🔐 Secure API requests using an API key

---

## 🔧 How It Works

1. The user enters a **city name**.
2. The app sends a request to the **OpenWeatherMap Geocoding API**, which returns:
    - Latitude
    - Longitude
3. Using these coordinates, another request is made to the **Current Weather Data API**.
4. The retrieved weather details are then displayed to the user in a clean and accessible interface.

The **OpenWeatherMap API** provides comprehensive weather data through multiple endpoints and returns data in formats
such as **JSON**, **XML**, or **HTML**.
This app specifically uses:

-   The **Geocoding API** (to convert city names to coordinates)
-   The **Current Weather API** (to fetch live weather details)

---

## 🛠️ Tech Stack

-   ⚛️ **React Native**
-   🚀 **Expo**
-   🌐 **OpenWeatherMap API**
-   📦 JavaScript (ES6+)
-   🎨 Custom React Native styling

---

## 🖼️ Screenshots

> Add your screenshots here
> ![App Screenshot](./screenshot_1.png) > ![App Screenshot](./screenshot_2.png)

---

## 👤 Author

**Tonye Hugo Onuoha**
📧 Email: [tonyeonuoha@gmail.com](mailto:tonyeonuoha@gmail.com)

---
