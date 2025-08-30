import React, { useState, useEffect } from 'react';
import Percentbar from '../components/ui/percentbar';
import useAxios from '../Hooks/makeRequest';
import { useParams } from 'react-router-dom';
import Lifeleft from '../components/Lifeleft/Lifeleft';
import useLifeStore from '../pages/Store';

const Questionstats = ({ message }) => {
    const { id } = useParams();
    const { response, fetchData } = useAxios();

    const [optionAcount, setOptionAcount] = useState("");
    const [optionBcount, setOptionBcount] = useState("");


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
        <div>
            Questionstats
            <div>{message}</div>
            <Percentbar optionA={optionAcount} optionB={optionBcount} />
        </div>
    );
};

export default Questionstats;
