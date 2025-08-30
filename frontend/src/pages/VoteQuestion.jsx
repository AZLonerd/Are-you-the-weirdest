import React from 'react'
import { useParams } from 'react-router-dom'

import Navbar from '../components/navbar';
const VoteQuestion = () => {

    const { id } = useParams();
    return (


        //flow-
        //useeffect and use id to do api request to get what question should be displayed from backend
        //set state the data
        //then when user clicks the next button to go to next question, call the backend
        //api voteQuestionroute.get("/question/handlenext/:questionid")
        // then navigate to the next question with useNavigate()
        <div>
            <Navbar />
            <div>{id}</div>
            <div>wifiewe</div>
        </div>

    )
}

export default VoteQuestion