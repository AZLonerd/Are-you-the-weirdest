import React, { useEffect, useState } from 'react';
import Topcomments from '../components/commentsrelated/Topcomments';
import useAxios from '../Hooks/makeRequest';
import { useParams } from 'react-router-dom';

const Commentslayout = () => {
    const [commenttree, setCommenttree] = useState("");
    const { response, error, loading, fetchData } = useAxios();
    const { id } = useParams();



    useEffect(() => {
        fetchData({
            url: `http://localhost:8080/api/getcommentsbyid/${id}`,
            method: 'get'
        });
    }, [id]);

    useEffect(() => {
        const token = localStorage.getItem("token")
    }, [])

    useEffect(() => {
        if (response) {
            setCommenttree(response);
        }
    }, [response]);

    return (
        <div>
            <Topcomments />
        </div>
    );
};

export default Commentslayout;
