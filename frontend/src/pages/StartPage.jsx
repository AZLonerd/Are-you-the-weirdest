import axios from 'axios';
import React, { useEffect, useState } from 'react';
import { useNavigate } from 'react-router-dom';

const StartPage = () => {
    const [nextQuestionNum, setNextQuestionNum] = useState(null);
    const navigate = useNavigate();

    // Navigate to the first question
    const redirectToQuestions = () => {

        const randomQuestion = Math.floor(Math.random() * 5 + 1)
        navigate(`/${randomQuestion}`)
    };

    return (
        <div>
            <h1>Start Page</h1>
            <button className='btn-blue' onClick={redirectToQuestions}>
                Get Started
            </button>
        </div>
    );
};

export default StartPage;
