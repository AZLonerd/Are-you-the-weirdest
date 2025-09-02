import React, { useEffect, useState, useRef } from 'react';
import Checkresultbutton from '../components/ui/Checkresultbutton';
import useAxios from '../Hooks/makeRequest';
import { useParams, useNavigate } from 'react-router-dom';
import axios from 'axios';
import useLifeStore from '../pages/Store';

const Questionlayout = ({ setStreak }) => {
    const [question, setQuestion] = useState("");
    const [optionALabel, setOptionALabel] = useState("");
    const [optionBLabel, setOptionBLabel] = useState("");
    const [selected, setSelected] = useState(null);
    const [ifmorevotedselected, setIfmorevotedselected] = useState(false);

    const { id } = useParams();
    const { response, fetchData } = useAxios();
    const navigate = useNavigate();
    const percentageRef = useRef(null);

    const loseLife = useLifeStore(state => state.loseLife);
    const setMessage1 = useLifeStore(state => state.setMessage1);
    const setMessage2 = useLifeStore(state => state.setMessage2);
    const setstreakmessage = useLifeStore(state => state.setstreakmessage);


    const checkresultbtn = useLifeStore(state => state.checkresultbtn)

    const togglecheckresultbtn = useLifeStore(state => state.togglecheckresultbtn)

    const resetstreakmessage = useLifeStore(state => state.resetstreakmessage)

    const lives = useLifeStore(state => state.lives)

    const points = useLifeStore(state => state.points)
    const resetGame = useLifeStore(state => state.resetGame)

    useEffect(() => {
        fetchData({ url: `http://localhost:8080/api/question/${id}`, method: "get" });
    }, [id]);

    useEffect(() => {
        if (response?.question) {
            const { text, optionA, optionB } = response.question;
            setQuestion(text);
            setOptionALabel(optionA);
            setOptionBLabel(optionB);
            setSelected(null);
        }
    }, [response]);

    async function Checkifpercentagewithin() {
        try {
            const result = await axios.post(
                `http://localhost:8080/api/question/ifpercentageright/${id}`,
                { percentage: percentageRef.current.value }
            );

            if (result.data.message === "Your answer is NOT within 3%") {
                loseLife();
                setstreakmessage();
                setMessage1();
            } else {
                setMessage2();
                resetstreakmessage();
            }

            if (!checkresultbtn) {
                togglecheckresultbtn()
            }
            navigate(`/VoteQuestion/${id}/Stats`);
        } catch (err) {
            console.log(err);
        }
    }

    const getOptionClass = (option) =>
        `flex-1 px-4 py-3 text-center font-semibold rounded-lg shadow-md cursor-pointer transition border-2 border-black-500 p-9
        ${selected === option ? "bg-green-500 text-white" : "bg-white text-gray-800 hover:bg-gray-100"} 
        ${ifmorevotedselected && selected !== option ? "opacity-50 cursor-not-allowed" : ""}`;

    return (
        <div className="flex justify-center p-4" >
            <div className="w-full max-w-lg p-6 rounded-xl shadow-lg border border-gray-200 bg-blue-500">
                <h2 className="text-xl md:text-2xl font-bold text-gray-800 mb-6 m-auto w-fit">{question}</h2>

                <div className="flex flex-col sm:flex-row gap-4 mb-6">
                    <button
                        className={getOptionClass("A")}
                        onClick={() => setSelected("A")}
                        disabled={ifmorevotedselected && selected !== "A"}
                    >
                        {optionALabel}
                    </button>

                    <button
                        className={getOptionClass("B")}
                        onClick={() => setSelected("B")}
                        disabled={ifmorevotedselected && selected !== "B"}
                    >
                        {optionBLabel}
                    </button>
                </div>

                <div className='m-auto w-fit'>
                    {checkresultbtn && <Checkresultbutton
                        buttonselected={selected}
                        setIfmorevotedselected={setIfmorevotedselected}
                        setStreak={setStreak}

                    />}
                </div>
                {ifmorevotedselected && (
                    <div className="mt-6 p-4 rounded-lg border border-gray-200">
                        <p className="text-black-400 mb-2 font-bold">Oops, you selected the more voted option.</p>
                        <p className="text-blakc-600 mb-4">Guess the percentage of people who picked the less picked option to avoid losing life.</p>
                        <input
                            ref={percentageRef}
                            type="number"
                            placeholder="Enter a whole number below 50"
                            className="w-full mb-4 px-4 py-2 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-400"
                        />
                        <button
                            onClick={Checkifpercentagewithin}
                            className="w-full bg-red-500 text-white font-semibold py-2 rounded-lg hover:bg-red-700 transition-colors"
                        >
                            Check Result
                        </button>
                    </div>
                )}
            </div>


            {/* Game Over Modal */}
            {lives === 0 && (
                <div className="fixed inset-0 flex items-center justify-center bg-black bg-opacity-50 z-50">
                    <div className="bg-white rounded-xl p-8 w-80 text-center shadow-lg">
                        <h2 className="text-2xl font-bold mb-4">Game Over!</h2>
                        <p className="mb-4">Your points: {points}</p>
                        <button
                            onClick={resetGame}
                            className="bg-blue-500 text-white py-2 px-6 rounded-lg hover:bg-blue-700 transition-colors"
                        >
                            Restart Game
                        </button>
                    </div>
                </div>
            )}

        </div>
    );
};

export default Questionlayout;


