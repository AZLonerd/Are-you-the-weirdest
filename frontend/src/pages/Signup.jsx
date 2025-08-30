import axios from 'axios'
import React, { useEffect, useRef, useState } from 'react'
import "../index.css"
import { useNavigate } from 'react-router-dom'

const Signup = () => {
    const navigate = useNavigate();
    const [username, setUsername] = useState("")
    const [email, setEmail] = useState("")
    const [password, setPassword] = useState("")
    const [confirmpw, setConfirmpw] = useState("")
    const [pwFeedback, setPwFeedback] = useState("")
    const [ifpwsame, setIfPwSame] = useState(true)
    const confirmation = useRef(null);

    useEffect(() => {
        setIfPwSame(password === confirmpw)
    }, [password, confirmpw])

    function checkPasswordStrength(pw) {
        const minLength = pw.length >= 8;
        const hasUpper = /[A-Z]/.test(pw);
        const hasLower = /[a-z]/.test(pw);
        const hasNumber = /[0-9]/.test(pw);
        const hasSpecial = /[!@#$%^&*(),.?":{}|<>]/.test(pw);

        if (!minLength) {
            setPwFeedback("At least 8 characters");
        } else if (!hasUpper || !hasLower) {
            setPwFeedback("Use both uppercase and lowercase letters");
        } else if (!hasNumber) {
            setPwFeedback("Include at least one number");
        } else if (!hasSpecial) {
            setPwFeedback("Include at least one special character");
        } else {
            setPwFeedback("Strong password ✅");
        }
    }

    async function handleSignup(e) {
        e.preventDefault();

        if (!ifpwsame) {
            alert("Passwords do not match");
            return;
        }

        try {
            const res = await axios.post("http://localhost:8080/auth/signup", {
                username,
                password,
                email,
            });

            alert(res.data.message);
            navigate("/");
        } catch (err) {
            console.error("Signup failed", err);
            alert("Signup failed. Try again.");
        }
    }

    return (
        <div className='h-screen flex justify-center items-center border-4'>
            <form onSubmit={handleSignup} className='flex justify-center w-[50%] h-[50%] border-2 '>
                <div className='block border-2 bg-amber-100 p-4 space-y-2'>
                    <div>
                        <input
                            placeholder='Username'
                            value={username}
                            onChange={(e) => setUsername(e.target.value)}
                            className='p-1 border w-full'
                        />
                    </div>
                    <div>
                        <input
                            placeholder='Email'
                            type="email"
                            value={email}
                            onChange={(e) => setEmail(e.target.value)}
                            className='p-1 border w-full'
                        />
                    </div>
                    <div>
                        <input
                            placeholder='Password'
                            type="password"
                            value={password}
                            onChange={(e) => {
                                checkPasswordStrength(e.target.value);
                                setPassword(e.target.value);
                            }}
                            className='p-1 border w-full'
                        />
                    </div>
                    <div className="text-sm text-gray-600">{pwFeedback}</div>
                    <div>
                        <input
                            onFocus={() => {
                                confirmation.current.style.display = "block"
                            }}
                            placeholder="Confirm password"
                            type="password"
                            value={confirmpw}
                            onChange={(e) => setConfirmpw(e.target.value)}
                            className='p-1 border w-full'
                        />
                    </div>
                    <div className="text-sm text-red-500 hidden" ref={confirmation}>
                        {!ifpwsame
                            ? (confirmpw ? "Passwords do not match" : "Repeat password")
                            : <div className='text-green-500'>Passwords match ✅</div>}
                    </div>
                    <button type="submit" className='btn btn-blue w-full'>Sign up</button>
                    <div>
                        <p>Already have an account?</p>
                        <button
                            type="button"
                            onClick={() => { navigate("/Login") }}
                            className='btn btn-blue w-full'
                        >
                            Login
                        </button>
                    </div>
                </div>
            </form>
        </div>
    )
}

export default Signup
