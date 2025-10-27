import { BrowserRouter as Router, Routes, Route, Link, useParams } from "react-router-dom";
import axios from "axios";
import React, { useState, useEffect } from "react";
const WeatherApp: React.FC = () => {
    const [city, setCity] = useState("");
    const [weather, setWeather] = useState<any>(null);
    const [error, setError] = useState("");
    const [loading, setLoading] = useState(false);


    const fetchWeather = async () => {
        if (!city) {
            setError("Vui lòng nhập tên thành phố!");
            return;
        }
        setError("");
        setLoading(true);
        try {
            const res = await axios.get(`https://wttr.in/${city}?format=j1`);
            setWeather(res.data);
        } catch (err) {
            setError("Không thể lấy dữ liệu thời tiết!");
            setWeather(null);
        } finally {
            setLoading(false);
        }
    };


    return (
        <div>
            <h2>🌦️ Ứng dụng Thời tiết</h2>
            <input
                type="text"
                placeholder="Nhập tên thành phố..."
                value={city}
                onChange={(e) => setCity(e.target.value)}
            />
            <button onClick={fetchWeather}>Xem thời tiết</button>
            {loading && <p>Đang tải...</p>}
            {error && <p style={{ color: "red" }}>{error}</p>}
            {weather && !loading && (
                <div>
                    <h3>{city.toUpperCase()}</h3>
                    <p>Nhiệt độ: {weather.current_condition[0].temp_C}°C</p>
                    <p>Tình trạng: {weather.current_condition[0].weatherDesc[0].value}</p>
                </div>
            )}
        </div>
    );
};
export default WeatherApp;
