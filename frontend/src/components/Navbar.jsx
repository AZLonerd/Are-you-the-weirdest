import React from 'react'
import { MdLeaderboard } from "react-icons/md"
import { IoMdSettings } from "react-icons/io"
import { useNavigate } from 'react-router-dom'

const Navbar = () => {
    const navigate = useNavigate();

    function loginroute() {
        navigate("/Login")
    }

    return (
        <nav className="flex justify-between items-center px-6 py-3 bg-gradient-to-r from-green-600 to-green-700 shadow-md">

            <div>
                <p className="text-white font-bold text-xl tracking-wide drop-shadow-md">
                    Are you
                </p>
                <p className="text-white font-bold text-xl tracking-wide drop-shadow-md">
                    the weirdest?
                </p>
            </div>


            <div className="flex items-center gap-3">

                <button className="p-2 rounded-full bg-white/20 hover:bg-white/30 transition-colors">
                    <MdLeaderboard className="text-white text-2xl" />
                </button>


                <button
                    onClick={loginroute}
                    className="px-4 py-1.5 bg-white text-purple-700 font-semibold rounded-lg shadow hover:bg-gray-100 transition"
                >
                    Login
                </button>


                <button className="p-2 rounded-full bg-white/20 hover:bg-white/30 transition-colors">
                    <IoMdSettings className="text-white text-2xl" />
                </button>
            </div>
        </nav >
    )
}

export default Navbar
