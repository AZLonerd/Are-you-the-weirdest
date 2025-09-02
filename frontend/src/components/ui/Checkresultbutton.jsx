import React from 'react';
import axios from 'axios';
import { useNavigate, useParams } from 'react-router-dom';
import { useState } from 'react';

import useLifeStore from '../../pages/Store';
const Checkresultbutton = ({ buttonselected, setIfmorevotedselected, setStreak }) => {
    const navigate = useNavigate();
    const { id } = useParams();

    const [Aoptionpicked, setAoptionpicked] = useState(null);
    const [Boptionpicked, setBoptionpicked] = useState(null)

    const [AorBpickedmore, setAorBpickedmore] = useState("")


    const checkresultbtn = useLifeStore(state => state.checkresultbtn)
    const togglecheckresultbtn = useLifeStore(state => state.togglecheckresultbtn)

    const message = useLifeStore(state => state.setMessage3)

    const resetstreakmessage = useLifeStore(state => state.resetstreakmessage)

    function didUserselectmorepickedoption() {
        const morePicked = Aoptionpicked >= Boptionpicked ? "A" : "B";

        setAorBpickedmore(morePicked);

        if (buttonselected === morePicked) {
            console.log(buttonselected);
            setIfmorevotedselected(true);

            togglecheckresultbtn();
            console.log("more is being selected");
            return;
        } else {
            message()
            setStreak()
            resetstreakmessage()
            navigate(`/VoteQuestion/${id}/Stats`);
        }
    }
    async function makerequest() {
        try {
            const result = await axios.post(`http://localhost:8080/api/addvotecounttodb/${id}`, {
                OptionAorB: buttonselected
            });

            const stats = await axios.get(`http://localhost:8080/api/question/${id}`);
            setAoptionpicked(stats.data.question.optionACount)
            setBoptionpicked(stats.data.question.optionBCount)

            didUserselectmorepickedoption();

        } catch (err) {
            console.error("Error adding vote:", err);
        }
    }

    return (
        <div>
            <button className="btn btn-blue" onClick={makerequest}>Check Result</button>
        </div>
    );
};

export default Checkresultbutton;
