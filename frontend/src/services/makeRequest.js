
import { useState } from "react"
const api = axios.create({
    baseURL: process.env.REACT_APP_SERVER_URL,
    withCredentials: true
})

const [response, setResponse] = useState("")

export function useAxios(url,) {

}