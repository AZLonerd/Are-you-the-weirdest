import React from 'react';
import axios from 'axios';
import { useNavigate, useParams } from 'react-router-dom';
import { useState } from 'react';

import useLifeStore from '../../pages/Store';
const Checkresultbutton = ({ buttonselected, setIfmorevotedselected }) => {
    const navigate = useNavigate();
    const { id } = useParams();

    const [Aoptionpicked, setAoptionpicked] = useState(null);
    const [Boptionpicked, setBoptionpicked] = useState(null)

    const [AorBpickedmore, setAorBpickedmore] = useState("")

    const message = useLifeStore(state => state.setMessage3)


    function didUserselectmorepickedoption() {
        const morePicked = Aoptionpicked >= Boptionpicked ? "A" : "B";

        setAorBpickedmore(morePicked);

        if (buttonselected === morePicked) {
            console.log(buttonselected);
            setIfmorevotedselected(true);
            console.log("more is being selected");
            return;
        } else {
            message()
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
