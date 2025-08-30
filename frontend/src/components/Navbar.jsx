import React from 'react'

import { MdLeaderboard } from "react-icons/md";

import { IoMdSettings } from "react-icons/io";

import { useNavigate } from 'react-router-dom';

const Navbar = () => {
    const navigate = useNavigate();
    function loginroute() {

        navigate("/Login")
    }
    return (
        <div className='flex justify-between mr-6'>
            <div>
                <h2>are you the weirdest?</h2>
            </div>
            <div className='flex gap-1.5'>
                <div className=""><button className="btn btn-blue"><MdLeaderboard /></button></div>
                <div className="">
                    <button onClick={loginroute}>login</button>
                </div>
                <div className=""><button><IoMdSettings /></button></div>
            </div>
        </div>
    )
}

export default Navbar