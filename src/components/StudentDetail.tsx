import { BrowserRouter as Router, Routes, Route, Link, useParams } from "react-router-dom";
import axios from "axios";
import React, { useState, useEffect } from "react";


// 👉 Thêm đoạn này
interface Student {
    id: number;
    name: string;
    email: string;
    phone: string;
    website: string;
}

const StudentDetail: React.FC = () => {
    const { id } = useParams<{ id: string }>();
    const [student, setStudent] = useState<Student | null>(null);

    useEffect(() => {
        axios
            .get(`https://jsonplaceholder.typicode.com/users/${id}`)
            .then((res) => setStudent(res.data));
    }, [id]);

    if (!student) return <p>Đang tải dữ liệu...</p>;

    return (
        <div>
            <h2>📘 Thông tin chi tiết sinh viên</h2>
            <p><strong>Họ tên:</strong> {student.name}</p>
            <p><strong>Email:</strong> {student.email}</p>
            <p><strong>Điện thoại:</strong> {student.phone}</p>
            <p><strong>Website:</strong> {student.website}</p>
            <Link to="/students">⬅ Quay lại danh sách</Link>
        </div>
    );
};

export default StudentDetail;
