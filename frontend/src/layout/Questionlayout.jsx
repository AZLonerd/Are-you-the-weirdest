import React, { useEffect, useRef, useState } from 'react';
import Checkresultbutton from '../components/ui/Checkresultbutton';

import useAxios from '../Hooks/makeRequest';
import { useParams } from 'react-router-dom';
import axios from 'axios';

import { useNavigate } from 'react-router-dom';

import useLifeStore from '../pages/Store';

const Questionlayout = ({ }) => {
    const [question, setQuestion] = useState("");
    const [optionALabel, setOptionALabel] = useState(""); // store text
    const [optionBLabel, setOptionBLabel] = useState("");

    const [selected, setSelected] = useState(null); // "A" or "B"

    const optionAbtn = useRef(null);
    const optionBbtn = useRef(null);

    const { id } = useParams();
    const { response, error, loading, fetchData } = useAxios();

    const [ifmorevotedselected, setIfmorevotedselected] = useState(false);

    const [percentage, setpercentage] = useState("")

    const navigate = useNavigate();
    const percentageRef = useRef(null)

    const loseLife = useLifeStore(state => state.loseLife);

    const setmessage = useLifeStore(state => state.setMessage1)
    const setmessage2 = useLifeStore(state => state.setMessage2)

    useEffect(() => {
        fetchData({
            url: `http://localhost:8080/api/question/${id}`,
            method: "get"
        });
    }, [id]);

    useEffect(() => {
        if (response && response.question) {
            const { text, optionA, optionB } = response.question;
            setQuestion(text);
            setOptionALabel(optionA);
            setOptionBLabel(optionB);
            setSelected(null); // reset on new question
        }
    }, [response]);

    function setStyle(choice) {
        if (choice === "A") {
            optionAbtn.current.style.backgroundColor = "blue";
            optionBbtn.current.disabled = true;
        } else {
            optionBbtn.current.style.backgroundColor = "blue";
            optionAbtn.current.disabled = true;
        }
    }

    async function Checkifpercentagewithin() {
        try {
            const result = await axios.post(`http://localhost:8080/api/question/ifpercentageright/${id}`, {
                percentage: percentageRef.current.value
            })

            console.log(result)

            if (result.data.message = "Your answer is NOT within 3%") {
                loseLife();
                setmessage()
            } else {
                setmessage2();
            }
            navigate(`/VoteQuestion/${id}/Stats`)



        } catch (err) {
            console.log(err)
        }


    }

    return (
        <div className='flex justify-center items-center border-2 h-[90%]'>
            <div>
                <div className='text-lg font-semibold mb-4'>
                    {question}
                </div>

                <div className='flex gap-4'>
                    <button
                        ref={optionAbtn}
                        onClick={() => {
                            setSelected("A");
                            setStyle("A");
                        }}
                    >
                        {optionALabel}
                    </button>

                    <button
                        ref={optionBbtn}
                        onClick={() => {
                            setSelected("B");
                            setStyle("B");
                        }}
                    >
                        {optionBLabel}
                    </button>
                </div>

                <div className='mt-4'>
                    <Checkresultbutton buttonselected={selected} setIfmorevotedselected={setIfmorevotedselected} />
                </div>

                {
                    ifmorevotedselected &&

                    <div>

                        <p>Oops, you selected the more voted option</p>
                        <p>guess the percentage of people who picked the less picked option</p>
                        <input className="input-dark" ref={percentageRef} placeholder='enter a whole number below 50 ' />
                        <button onClick={Checkifpercentagewithin} className="btn-blue" type='submit'>check result</button>


                    </div>
                }
            </div>
        </div>
    );
};

export default Questionlayout;
