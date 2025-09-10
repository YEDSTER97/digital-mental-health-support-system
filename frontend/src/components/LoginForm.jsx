import React, { useState } from 'react';
import axios from 'axios';

function LoginForm() {
    const [username, setUsername] = useState("");
    const [password, setPassword] = useState("");
    const handleSubmit = async (e) => {
        e.preventDefault();
        const res = await axios.post("http://localhost:8000/auth/login", { username, password });
        alert(res.data.token);
    };
    return (
        <form onSubmit={handleSubmit}>
            <input type="text" onChange={e => setUsername(e.target.value)} placeholder="Username" required />
            <input type="password" onChange={e => setPassword(e.target.value)} placeholder="Password" required />
            <button type="submit">Login</button>
        </form>
    );
}

export default LoginForm;