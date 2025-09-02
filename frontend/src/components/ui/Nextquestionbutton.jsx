import React from 'react'

import useAxios from '../../Hooks/makeRequest'
import { useNavigate, useParams } from 'react-router-dom'
import useLifeStore from '../../pages/Store'
const Nextquestionbutton = () => {
    const navigate = useNavigate()
    const { id } = useParams();
    const { fetchData, response, error, loading } = useAxios();



    console.log(response)
    const nextQuestion = async () => {
        try {
            const result = await fetchData({
                url: `http://localhost:8080/api/question/handlenext/${id}`,
                method: "get"
            });

            const nextQuestionId = result.nextQuestion;

            if (nextQuestionId) {
                navigate(`/${nextQuestionId}`);
            } else {
                console.error("nextQuestion ID not found in response.");
            }
        } catch (err) {
            console.error("Error fetching next question:", err);
        }
    };

    return (
        <div onClick={nextQuestion} className='btn btn-blue w-fit ml-auto'>Generate Next Question</div>
    )
}

export default Nextquestionbutton