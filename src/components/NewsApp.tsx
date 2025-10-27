import { BrowserRouter as Router, Routes, Route, Link, useParams } from "react-router-dom";
import axios from "axios";
import React, { useState, useEffect } from "react";

interface News {
    id: number;
    title: string;
    image_url: string;
    summary: string;
    url: string;
    published_at: string;
}


const NewsApp: React.FC = () => {
    const [articles, setArticles] = useState<News[]>([]);


    useEffect(() => {
        axios
            .get("https://api.spaceflightnewsapi.net/v4/articles?limit=10")
            .then((res) => setArticles(res.data.results));
    }, []);


    return (
        <div>
            <h2>📰 Tin tức vũ trụ</h2>
            {articles.map((a) => (
                <div key={a.id} className="news-card">
                    <img src={a.image_url} alt={a.title} width="300" />
                    <h3>{a.title}</h3>
                    <p>{a.summary}</p>
                    <a href={a.url} target="_blank" rel="noopener noreferrer">
                        Đọc tin gốc
                    </a>
                    <p><i>Ngày đăng: {new Date(a.published_at).toLocaleDateString()}</i></p>
                    <hr />
                </div>
            ))}
        </div>
    );
};
export default NewsApp;