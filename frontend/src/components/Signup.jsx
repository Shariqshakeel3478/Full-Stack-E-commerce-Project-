import React, { useState } from 'react'
import '../styles/signUp.css'
import { useNavigate, Link } from 'react-router-dom'
import Swal from 'sweetalert2' // Alert ke liye behtar library

export default function Signup() {
    const [username, setUsername] = useState("")
    const [email, setEmail] = useState("")
    const [password, setPassword] = useState("")
    const [loading, setLoading] = useState(false); // Loading state
    const navigate = useNavigate();

    const handleSubmit = async (e) => {
        e.preventDefault();
        setLoading(true); // Request start hote hi loading true

        try {
            const res = await fetch("http://localhost:5000/signup", {
                method: "POST",
                headers: {
                    "Content-Type": "application/json"
                },
                body: JSON.stringify({ username, email, password })
            });

            const data = await res.json();

            if (res.ok) {
                Swal.fire({
                    title: "Success!",
                    text: "Account created successfully",
                    icon: "success",
                    timer: 2000
                });
                navigate('/login');
            } else {
                // Backend se aane wala error message dikhayein (e.g. "User already exists")
                Swal.fire("Error", data.error || "Signup failed", "error");
                console.log(data.error)
            }
        }
        catch (err) {
            // Agar backend OFF hai (ERR_CONNECTION_REFUSED), to ye chalega
            Swal.fire("Server Error", "Backend server is not running!", "error");
            console.error("Error:", err);
        } finally {
            setLoading(false); // Request khatam hote hi loading false
        }
    }

    return (
        <div className="signup-container">
            <form onSubmit={handleSubmit} className="signup-form">
                <h2>Create Account</h2>

                <input 
                    type="text" 
                    value={username} 
                    onChange={(e) => setUsername(e.target.value)} 
                    placeholder="Username" 
                    required 
                />
                <input 
                    type="email" 
                    placeholder="Email" 
                    value={email} 
                    onChange={(e) => setEmail(e.target.value)} 
                    required 
                />
                <input 
                    type="password" 
                    placeholder="Password" 
                    value={password} 
                    onChange={(e) => setPassword(e.target.value)} 
                    required 
                />

                <button type="submit" disabled={loading}>
                    {loading ? "Signing up..." : "Sign Up"}
                </button>
                
                <p style={{ color: "black" }}>
                    Already have an account? <Link to="/login">Login</Link>
                </p>
            </form>
        </div>
    )
}