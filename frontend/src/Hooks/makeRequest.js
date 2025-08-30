import { useState } from "react";

import axios from "axios";
const useAxios = () => {

    const [response, setResponse] = useState("")
    const [error, setError] = useState("")
    const [loading, setLoading] = useState("")

    const axiosInstance = axios.create({
        baseURL: ""
    })

    const fetchData = async ({ url, method, data = {}, params = {}, }) => {
        setLoading(true)
        try {
            const result = await axiosInstance({
                url,
                method,
                data,
                params
            })

            setResponse(result.data)
            return result.data;

        } catch (error) {
            setError(error.response ? error.response.data : error.message);
        } finally {
            setLoading(false)
        }
    }

    return { response, error, loading, fetchData }
}




export default useAxios;