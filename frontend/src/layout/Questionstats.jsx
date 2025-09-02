import React, { useState, useEffect } from 'react';
import Percentbar from '../components/ui/percentbar';
import useAxios from '../Hooks/makeRequest';
import { useParams } from 'react-router-dom';
import useLifeStore from '../pages/Store';

const Questionstats = ({ message }) => {
    const { id } = useParams();
    const { response, fetchData } = useAxios();

    const [optionAcount, setOptionAcount] = useState(0);
    const [optionBcount, setOptionBcount] = useState(0);

    const total = optionAcount + optionBcount;
    const optionApercentage = total ? ((optionAcount / total) * 100).toFixed(0) : 0;
    const optionBpercentage = total ? 100 - optionApercentage : 0;

    const streakmessage = useLifeStore(state => state.streakmessage);


    let backgroundcolorformessage = "bg-red-500"; // default

    if (
        streakmessage === "you guessed the less picked option!" ||
        streakmessage === "you guessed the percentage within range" ||
        streakmessage === "Your life stayed the same"
    ) {
        backgroundcolorformessage = "bg-green-500";
    }

    useEffect(() => {
        fetchData({
            url: `http://localhost:8080/api/question/${id}`,
            method: "get"
        });
    }, [id]);

    useEffect(() => {
        if (response && response.question) {
            const { optionACount, optionBCount } = response.question;
            setOptionAcount(optionACount);
            setOptionBcount(optionBCount);
        }
    }, [response]);

    return (
        <div className="max-w-xl mx-auto mt-10 p-6 bg-white rounded-2xl shadow-lg border border-gray-200">
            <h2 className="text-2xl font-bold text-gray-800 mb-4 text-center">Question Stats</h2>

            {message && (
                <div className="mb-4 p-3 bg-blue-50 text-blue-700 rounded-lg text-center">
                    {message}
                </div>
            )}

            {streakmessage && (
                <div
                    className={`mb-4 p-3 text-white rounded-lg text-center ${backgroundcolorformessage}`}
                >
                    {streakmessage}
                </div>
            )}


            <div className="mb-6">
                <Percentbar optionA={optionAcount} optionB={optionBcount} />
            </div>


        </div>
    );
};

export default Questionstats;
