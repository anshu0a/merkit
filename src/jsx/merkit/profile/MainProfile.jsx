import { useState, useEffect } from "react"
import "../../../css/merkit/profile/mainProfile.css"
import About from "./About"

import { useParams } from "react-router-dom";
import api from "../../../help/api"
import Alert from "../../../help/Alert"
const SERVER = import.meta.env.VITE_BACKEND_SERVER;

export default function MainProfile() {
    const { username } = useParams();
    const [extra, setExtra] = useState({ male: !false, msg: "", typ: "", loading: false })
    const [data, setData] = useState(undefined)


    async function fetchUserData() {
        try {
            if (extra.loading) return;
            setExtra((pre) => ({ ...pre, loading: true, msg: "", typ: "" }))
            const res = await api.get(`${SERVER}/users/profile/${username}`);
            console.log(res.data)
            setData((pre) => (res.data))
        } catch (e) {
            console.log("profile Error: ", e);
            setExtra((pre) => ({ ...pre, msg: e.message || "Server Side Error", typ: "er" }))

        } finally {
            setExtra((pre) => ({ ...pre, loading: false }))

        }

    }

    useEffect(() => {
        fetchUserData();
    }, [])


    return ( data !== undefined && 
        <>
            <div className={`mainProfile ${extra.male ? "mainProfilem" : ""} wd isFlex`}>
                <About data={data} male={extra.male} />
            </div>
            <Alert msg={extra.msg} setMsg={setData} typ={extra.typ}/>
        </>
    )
}