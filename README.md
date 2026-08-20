# 🌤️ Weather App

A simple weather application built using **React.js** that displays the current weather information for a searched city.

## 🚀 Features

* 🔍 Search weather by city name
* 🌡️ Displays current temperature
* 📉 Displays minimum temperature
* 📈 Displays maximum temperature
* 💧 Displays humidity
* ☁️ Displays current weather condition
* ⚛️ Built using React components and `useState`
* 🔐 API key stored using environment variables

## 🛠️ Technologies Used

* React.js
* JavaScript
* HTML
* CSS
* Material UI
* OpenWeather API
* Vite

## 📂 Project Structure

```text
src/
├── assets/
├── App.jsx
├── WeatherApp.jsx
├── SearchBox.jsx
├── InfoBox.jsx
├── SearchBox.css
├── InfoBox.css
├── App.css
└── main.jsx
```

## ⚙️ Setup and Installation

Clone the repository:

```bash
git clone <your-github-repository-url>
```

Navigate to the project:

```bash
cd <project-folder>
```

Install dependencies:

```bash
npm install
```

Create a `.env` file in the project root:

```env
VITE_WEATHER_API_KEY=your_api_key_here
```

Start the development server:

```bash
npm run dev
```

The application will be available on the local Vite development server.

## 🔑 Environment Variables

The API key is stored in a `.env` file and is excluded from Git using `.gitignore`.

```env
VITE_WEATHER_API_KEY=your_api_key_here
```

**Do not upload your actual API key to GitHub.**

## 📸 Application

The application allows users to search for a city and view its current weather information.

## 📌 Future Improvements

* Add a 5-day weather forecast
* Add weather icons
* Add current location detection
* Add temperature unit conversion
* Improve responsive design
* Add loading and error states

## 👨‍💻 Author

**Likhith Gowda**

Built as a React.js learning project.

