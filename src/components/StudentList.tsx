import React, { useState, useEffect } from "react";
import axios from "axios";
import { Link } from "react-router-dom";

interface Student {
    id: number;
    name: string;
    email: string;
}

const StudentList: React.FC = () => {
    const [students, setStudents] = useState<Student[]>([]);

    useEffect(() => {
        axios.get("https://jsonplaceholder.typicode.com/users")
            .then((res) => setStudents(res.data))
            .catch(() => alert("Không thể tải danh sách sinh viên!"));
    }, []);

    return (
        <div style={{ padding: "20px" }}>
            <h2>👩‍🎓 Danh sách sinh viên</h2>
            <ul>
                {students.map((s) => (
                    <li key={s.id} style={{ marginBottom: "8px" }}>
                        <Link to={`/students/${s.id}`}>{s.name}</Link> - {s.email}
                    </li>
                ))}
            </ul>
        </div>
    );
};

export default StudentList;

