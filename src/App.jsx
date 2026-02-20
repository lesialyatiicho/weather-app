
//715e4f4f95ff523b8d60e2763279f35a

import { useEffect, useState } from "react"
import "./App.css"

const API_KEY = "715e4f4f95ff523b8d60e2763279f35a"

export default function App() {
    const [city, setCity] = useState("")
    const [country, setCountry] = useState("")
    const [weather, setWeather] = useState(null)

    const [bgColor, setBgColor] = useState("#eaf4ff")
    const [textColor, setTextColor] = useState("#0b1b2b")

    const [loading, setLoading] = useState(false)


    const [error, setError] = useState("")


    useEffect(() => {
        const savedCity = localStorage.getItem("favCity")
        const savedCountry = localStorage.getItem("favCountry")
        const savedBg = localStorage.getItem("bgColor")
        const savedText = localStorage.getItem("textColor")


        if (savedCity) setCity(savedCity)
        if (savedCountry) setCountry(savedCountry)
        if (savedBg) setBgColor(savedBg)
        if (savedText) setTextColor(savedText)
    }, [])

    useEffect(() => {
        localStorage.setItem("favCity", city)
        localStorage.setItem("favCountry", country)
        localStorage.setItem("bgColor", bgColor)
        localStorage.setItem("textColor", textColor)
    }, [city, country, bgColor, textColor])


    function formatTime(unix) {
        return new Date(unix * 1000).toLocaleTimeString([], { hour: "2-digit", minute: "2-digit" })
    }




    function isDayNow() {
        if (!weather?.sys) return true
        const now = Date.now() / 1000
        return now >= weather.sys.sunrise && now < weather.sys.sunset

    }

    async function getWeather() {
        setError("")
        setWeather(null)

        if (!city.trim()) {
            setError("Type a city name")
            return

        }

        setLoading(true)
        try {
            const q = encodeURIComponent(`${city.trim()},${country.trim()}`)
            const res = await fetch(
                `https://api.openweathermap.org/data/2.5/weather?q=${q}&units=metric&appid=${API_KEY}`


            )
            const data = await res.json()

            if (!res.ok) {
                setError(data?.message || "Something went wrong")
            } else {
                setWeather(data)
            }
        } catch {
            setError("Network error")
        } finally {
            setLoading(false)

        }



    }

    function onKeyDown(e) {
        if (e.key === "Enter") getWeather()
    }

    return (
        <div className="page" style={{ background: bgColor, color: textColor }}>
            <div className="card">
                <div className="header">
                    <div>

                        <h1>Weather</h1>
                        <p className="sub">city + country, sunrise/sunset, day/night</p>
                    </div>
                    <div className="badge">{isDayNow() ? "day 🌞" : "night 🌙"}</div>
                </div>


                <div className="inputs">
                    <input
                        type="text"
                        placeholder="City"
                        value={city}
                        onChange={e => setCity(e.target.value)}
                        onKeyDown={onKeyDown}
                    />
                    <input
                        type="text"
                        placeholder="Country (optional)"

                        value={country}
                        onChange={e => setCountry(e.target.value)}
                        onKeyDown={onKeyDown}
                    />
                    <button onClick={getWeather} disabled={loading}>
                        {loading ? "Loading..." : "Search"}
                    </button>
                </div>

                {loading && (

                    <div className="loaderWrap">
                        <div className="loader" />
                        <p className="hint">Fetching weather...</p>
                    </div>
                )}

                {error && !loading && <div className="error">{error}</div>}

                {weather?.main && !loading && !error && (
                    <div className="result">
                        <div className="top">
                            <div>


                                <h2>{weather.name}</h2>
                                <p className="desc">{weather.weather?.[0]?.description}</p>
                            </div>
                            <div className="temp">
                                <span className="t">{Math.round(weather.main.temp)}°</span>
                                <span className="c">C</span>
                            </div>
                        </div>



                        <div className="grid">
                            <div className="box">
                                <p className="label">Feels like</p>
                                <p className="value">{Math.round(weather.main.feels_like)}°C</p>
                            </div>
                            <div className="box">
                                <p className="label">Humidity</p>
                                <p className="value">{weather.main.humidity}%</p>
                            </div>

                            <div className="box">
                                <p className="label">Sunrise</p>

                                <p className="value">{formatTime(weather.sys.sunrise)}</p>
                            </div>

                            <div className="box">
                                <p className="label">Sunset</p>
                                <p className="value">{formatTime(weather.sys.sunset)}</p>
                            </div>
                        </div>

                    </div>
                )}

                <div className="settings">
                    <div className="settingsTop">
                        <h3>Settings</h3>
                        <p className="small">saved automatically</p>

                    </div>


                    <div className="colors">
                        <label className="colorRow">

                            <span>Background</span>
                            <input type="color" value={bgColor} onChange={e => setBgColor(e.target.value)} />
                        </label>

                        <label className="colorRow">
                            <span>Text</span>
                            <input type="color" value={textColor} onChange={e => setTextColor(e.target.value)} />
                        </label>

                    </div>


                </div>





            </div>
        </div>

    )

}