import React from 'react';
import { useNavigate } from 'react-router-dom';

const StartPage = () => {
    const navigate = useNavigate();

    // Navigate to a random question
    const redirectToQuestions = () => {
        const randomQuestion = Math.floor(Math.random() * 5 + 1);
        navigate(`/${randomQuestion}`);
    };

    return (
        <div className="flex flex-col items-center justify-center h-screen bg-gradient-to-br from-blue-100 via-purple-100 to-pink-100 text-center px-6">
            <h1 className="text-4xl md:text-5xl font-bold text-gray-800 mb-6 drop-shadow-lg">
                Are You The Weirdest??
            </h1>
            <p className="text-lg md:text-xl text-gray-600 mb-8 max-w-lg">
                Try pick the least picked Option to get streaks
            </p>
            <button
                onClick={redirectToQuestions}
                className="px-8 py-3 rounded-2xl bg-blue-600 text-white text-lg font-semibold shadow-md hover:bg-blue-700 hover:shadow-lg transition-all duration-300"
            >
                Start looking at Questions
            </button>
        </div>
    );
};

export default StartPage;
