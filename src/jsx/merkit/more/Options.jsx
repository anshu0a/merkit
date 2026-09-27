import { useState } from "react"
import "../../../css/merkit/more-css/options.css"
import Pop from "./Pop"
import axios from "axios"
import Alert from "../../../help/Alert"
import Loading from "../../../help/chat/loading"
import { randomActivity } from "./activity"

export default function Options() {
    const [info, setInfo] = useState({
        pop: false,
        line1: "",
        line2: "",
        btn: "",
        name: "",
        loading: false,
        msg: ""
    })

    async function askJoke() {
        try {
            setInfo((pre) => ({ ...pre, loading: true, line1: "", line2: "", btn: "", name: "" }));
            const result = await axios.get("https://v2.jokeapi.dev/joke/Any")
            const res = result.data
            
            if (!res.error) {
                if (res.type === "twopart") {
                    setInfo((pre) => ({ ...pre, pop: true, btn: "Hahaha", line1: res.setup, line2: res.delivery }));
                } else {
                    setInfo((pre) => ({ ...pre, pop: true, btn: "Hahaha", line1: res.joke }));
                }

            }
        } catch (e) {
            console.log(e)
            console.log(e.message)
            setInfo((pre) => ({ ...pre, msg: e.message || "Somthing went wrong", typ: "er" }));

        } finally {
            setInfo((pre) => ({ ...pre, loading: false }));
        }
    }

    async function askQuote() {
        try {
            setInfo((pre) => ({ ...pre, loading: true, line1: "", line2: "", btn: "", name: "" }));
            const result = await axios.get("http://api.quotable.io/random")
            const res = result.data
            
            setInfo((pre) => ({ ...pre, pop: true, btn: "Love it", line1: res.content, name: res.author }));



        } catch (e) {
            console.log(e)
            console.log(e.message)
            setInfo((pre) => ({ ...pre, msg: e.message || "Somthing went wrong", typ: "er" }));

        } finally {
            setInfo((pre) => ({ ...pre, loading: false }));
        }
    }

    async function askFact() {
        try {
            setInfo((pre) => ({ ...pre, loading: true, line1: "", line2: "", btn: "", name: "" }));
            const result = await axios.get("https://uselessfacts.jsph.pl/api/v2/facts/random")
            const res = result.data
            
            setInfo((pre) => ({ ...pre, pop: true, btn: "Interesting", line1: res.text, name: res.source }));
        } catch (e) {
            console.log(e)
            console.log(e.message)
            setInfo((pre) => ({ ...pre, msg: e.message || "Somthing went wrong", typ: "er" }));

        } finally {
            setInfo((pre) => ({ ...pre, loading: false }));
        }
    }

    async function askAdvice() {
        try {
            setInfo((pre) => ({ ...pre, loading: true, line1: "", line2: "", btn: "", name: "" }));
            const result = await axios.get("https://api.adviceslip.com/advice")
            const res = result.data.slip
            
            setInfo((pre) => ({ ...pre, pop: true, btn: "Got it", line1: res.advice , name:"adviceslip"}));
        } catch (e) {
            console.log(e)
            console.log(e.message)
            setInfo((pre) => ({ ...pre, msg: e.message || "Somthing went wrong", typ: "er" }));

        } finally {
            setInfo((pre) => ({ ...pre, loading: false }));
        }
    }


    function askActivity() {
        setInfo((pre) => ({ ...pre, pop: true, line1: randomActivity(), line2: "", btn: "Done", name: "merkit" }));

    }






    return (
        <div className="inMainMore isFlex wd">
            <div onClick={() => askJoke()} className="opt wd isFlex clk">
                <svg viewBox="0 0 1024 1024" fill="#000000">
                    <path d="M350.208 192.512h61.44v61.44h-61.44zM411.648 251.904h61.44v61.44h-61.44zM473.088 251.904h61.44v61.44h-61.44z" fill="#009944"></path>
                    <path d="M532.48 192.512h61.44v61.44h-61.44z" fill="#009944"></path>
                    <path d="M229.376 374.784h61.44v61.44h-61.44zM290.816 313.344h61.44v61.44h-61.44z" fill="#601986"></path>
                    <path d="M350.208 313.344h61.44v61.44h-61.44zM290.816 374.784h61.44v61.44h-61.44z" fill="#601986"></path>
                    <path d="M350.208 374.784h61.44v61.44h-61.44z" fill="#601986"></path>
                    <path d="M473.088 313.344h61.44v61.44h-61.44z" fill="#009944"></path>
                    <path d="M411.648 374.784h61.44v61.44h-61.44z" fill="#601986"></path>
                    <path d="M532.48 313.344h61.44v61.44h-61.44zM593.92 313.344h61.44v61.44h-61.44z" fill="#009944"></path>
                    <path d="M593.92 374.784h61.44v61.44h-61.44zM229.376 434.176h61.44v61.44h-61.44zM290.816 434.176h61.44v61.44h-61.44z" fill="#601986"></path>
                    <path d="M350.208 434.176h61.44v61.44h-61.44zM290.816 495.616h61.44v61.44h-61.44z" fill="#601986"></path>
                    <path d="M350.208 495.616h61.44v61.44h-61.44zM411.648 434.176h61.44v61.44h-61.44zM532.48 434.176h61.44v61.44h-61.44zM593.92 434.176h61.44v61.44h-61.44zM532.48 495.616h61.44v61.44h-61.44zM593.92 495.616h61.44v61.44h-61.44z" fill="#601986"></path>
                    <path d="M473.088 557.056h61.44v61.44h-61.44z" fill="#009944"></path>
                    <path d="M411.648 616.448h61.44v61.44h-61.44zM473.088 616.448h61.44v61.44h-61.44zM593.92 557.056h61.44v61.44h-61.44zM655.36 374.784h61.44v61.44h-61.44z" fill="#601986"></path>
                    <path d="M655.36 434.176h61.44v61.44h-61.44z" fill="#601986"></path>
                    <path d="M714.752 434.176h61.44v61.44h-61.44zM655.36 495.616h61.44v61.44h-61.44z" fill="#601986"></path>
                    <path d="M714.752 495.616h61.44v61.44h-61.44zM655.36 557.056h61.44v61.44h-61.44zM350.208 677.888h61.44v61.44h-61.44zM350.208 739.328h61.44v61.44h-61.44zM411.648 677.888h61.44v61.44h-61.44zM473.088 677.888h61.44v61.44h-61.44zM411.648 739.328h61.44v61.44h-61.44zM473.088 739.328h61.44v61.44h-61.44z" fill="#601986"></path>
                    <path d="M532.48 677.888h61.44v61.44h-61.44zM532.48 739.328h61.44v61.44h-61.44zM411.648 798.72h61.44v61.44h-61.44z" fill="#601986"></path>
                    <path d="M473.088 798.72h61.44v61.44h-61.44z" fill="#601986"></path>
                </svg>
                <p className="flow">Give me something funny</p>
            </div>
            <div onClick={() => askQuote()} className="opt wd isFlex clk">
                <svg viewBox="0 0 1024 1024" fill="#000000">
                    <path d="M489.472 227.328h61.44v61.44h-61.44z" fill="#009944"></path>
                    <path d="M430.08 286.72h61.44v61.44h-61.44z" fill="#FFC933"></path>
                    <path d="M489.472 286.72h61.44v61.44h-61.44zM550.912 286.72h61.44v61.44h-61.44zM368.64 348.16h61.44v61.44h-61.44z" fill="#FFC933"></path>
                    <path d="M309.248 407.552h61.44v61.44h-61.44z" fill="#FFC933"></path>
                    <path d="M368.64 407.552h61.44v61.44h-61.44zM430.08 348.16h61.44v61.44h-61.44z" fill="#FFC933"></path>
                    <path d="M489.472 348.16h61.44v61.44h-61.44z" fill="#FFC933"></path>
                    <path d="M430.08 407.552h61.44v61.44h-61.44z" fill="#FFC933"></path>
                    <path d="M489.472 407.552h61.44v61.44h-61.44zM550.912 348.16h61.44v61.44h-61.44zM612.352 348.16h61.44v61.44h-61.44z" fill="#FFC933"></path>
                    <path d="M550.912 407.552h61.44v61.44h-61.44zM612.352 407.552h61.44v61.44h-61.44zM247.808 530.432h61.44v61.44h-61.44zM309.248 468.992h61.44v61.44h-61.44z" fill="#FFC933"></path>
                    <path d="M368.64 468.992h61.44v61.44h-61.44zM309.248 530.432h61.44v61.44h-61.44z" fill="#FFC933"></path>
                    <path d="M368.64 530.432h61.44v61.44h-61.44zM430.08 468.992h61.44v61.44h-61.44z" fill="#FFC933"></path>
                    <path d="M489.472 468.992h61.44v61.44h-61.44zM430.08 530.432h61.44v61.44h-61.44z" fill="#FFC933"></path>
                    <path d="M489.472 530.432h61.44v61.44h-61.44zM550.912 468.992h61.44v61.44h-61.44zM612.352 468.992h61.44v61.44h-61.44zM550.912 530.432h61.44v61.44h-61.44zM612.352 530.432h61.44v61.44h-61.44z" fill="#FFC933"></path>
                    <path d="M247.808 589.824h61.44v61.44h-61.44zM247.808 651.264h61.44v61.44h-61.44zM309.248 589.824h61.44v61.44h-61.44z" fill="#FFB806"></path>
                    <path d="M368.64 589.824h61.44v61.44h-61.44zM309.248 651.264h61.44v61.44h-61.44z" fill="#FFB806"></path>
                    <path d="M368.64 651.264h61.44v61.44h-61.44zM430.08 589.824h61.44v61.44h-61.44z" fill="#FFB806"></path>
                    <path d="M489.472 589.824h61.44v61.44h-61.44zM430.08 651.264h61.44v61.44h-61.44z" fill="#FFB806"></path>
                    <path d="M489.472 651.264h61.44v61.44h-61.44zM550.912 589.824h61.44v61.44h-61.44zM612.352 589.824h61.44v61.44h-61.44zM550.912 651.264h61.44v61.44h-61.44zM612.352 651.264h61.44v61.44h-61.44z" fill="#FFB806"></path>
                    <path d="M671.744 407.552h61.44v61.44h-61.44zM671.744 468.992h61.44v61.44h-61.44zM671.744 530.432h61.44v61.44h-61.44zM733.184 530.432h61.44v61.44h-61.44z" fill="#FFC933"></path>
                    <path d="M671.744 589.824h61.44v61.44h-61.44zM733.184 589.824h61.44v61.44h-61.44zM671.744 651.264h61.44v61.44h-61.44zM733.184 651.264h61.44v61.44h-61.44zM309.248 712.704h61.44v61.44h-61.44z" fill="#FFB806"></path>
                    <path d="M368.64 712.704h61.44v61.44h-61.44z" fill="#FFB806"></path>
                    <path d="M368.64 772.096h61.44v61.44h-61.44z" fill="#FFB806"></path>
                    <path d="M309.248 772.096h61.44v61.44h-61.44zM430.08 712.704h61.44v61.44h-61.44z" fill="#FFB806"></path>
                    <path d="M489.472 712.704h61.44v61.44h-61.44z" fill="#FFB806"></path>
                    <path d="M430.08 772.096h61.44v61.44h-61.44z" fill="#FFB806"></path>
                    <path d="M489.472 772.096h61.44v61.44h-61.44zM550.912 712.704h61.44v61.44h-61.44zM612.352 712.704h61.44v61.44h-61.44z" fill="#FFB806"></path>
                    <path d="M550.912 772.096h61.44v61.44h-61.44zM612.352 772.096h61.44v61.44h-61.44z" fill="#FFB806"></path>
                    <path d="M671.744 712.704h61.44v61.44h-61.44z" fill="#FFB806"></path>
                    <path d="M671.744 772.096h61.44v61.44h-61.44zM430.08 833.536h61.44v61.44h-61.44z" fill="#FFB806"></path>
                    <path d="M489.472 833.536h61.44v61.44h-61.44zM550.912 833.536h61.44v61.44h-61.44z" fill="#FFB806"></path>
                    <path d="M550.912 163.84h61.44v61.44h-61.44z" fill="#009944"></path>
                </svg>
                <p className="flow">Something to Think About</p>
            </div>
            <div onClick={() => askFact()} className="opt wd isFlex clk">
                <svg viewBox="0 0 1024 1024" fill="#000000"><g id="SVGRepo_bgCarrier" strokeWidth="0"></g>
                    <path d="M319.488 280.576h61.44v61.44h-61.44zM380.928 280.576h61.44v61.44h-61.44zM442.368 219.136h61.44v61.44h-61.44z" fill="#FFB217"></path>
                    <path d="M442.368 280.576h61.44v61.44h-61.44z" fill="#FF3924"></path>
                    <path d="M501.76 219.136h61.44v61.44h-61.44z" fill="#FFB217"></path>
                    <path d="M501.76 280.576h61.44v61.44h-61.44z" fill="#FF3924"></path>
                    <path d="M563.2 280.576h61.44v61.44h-61.44zM260.096 339.968h61.44v61.44h-61.44zM260.096 401.408h61.44v61.44h-61.44z" fill="#FFB217"></path>
                    <path d="M319.488 339.968h61.44v61.44h-61.44zM380.928 339.968h61.44v61.44h-61.44zM319.488 401.408h61.44v61.44h-61.44zM380.928 401.408h61.44v61.44h-61.44zM442.368 339.968h61.44v61.44h-61.44zM442.368 401.408h61.44v61.44h-61.44z" fill="#FF3924"></path>
                    <path d="M501.76 339.968h61.44v61.44h-61.44zM563.2 339.968h61.44v61.44h-61.44zM501.76 401.408h61.44v61.44h-61.44zM563.2 401.408h61.44v61.44h-61.44z" fill="#FF3924"></path>
                    <path d="M198.656 462.848h61.44v61.44h-61.44z" fill="#FFB217"></path>
                    <path d="M260.096 462.848h61.44v61.44h-61.44z" fill="#FF3924"></path>
                    <path d="M319.488 462.848h61.44v61.44h-61.44zM380.928 462.848h61.44v61.44h-61.44z" fill="#FF3924"></path>
                    <path d="M442.368 462.848h61.44v61.44h-61.44z" fill="#FFB217"></path>
                    <path d="M501.76 462.848h61.44v61.44h-61.44z" fill="#FFB217"></path>
                    <path d="M563.2 462.848h61.44v61.44h-61.44z" fill="#FF3924"></path>
                    <path d="M198.656 522.24h61.44v61.44h-61.44z" fill="#FFB217"></path>
                    <path d="M260.096 522.24h61.44v61.44h-61.44z" fill="#FF3924"></path>
                    <path d="M260.096 583.68h61.44v61.44h-61.44z" fill="#FFB217"></path>
                    <path d="M319.488 522.24h61.44v61.44h-61.44zM380.928 522.24h61.44v61.44h-61.44zM319.488 583.68h61.44v61.44h-61.44zM380.928 583.68h61.44v61.44h-61.44z" fill="#FF3924"></path>
                    <path d="M442.368 522.24h61.44v61.44h-61.44z" fill="#FFB217"></path>
                    <path d="M442.368 583.68h61.44v61.44h-61.44z" fill="#FF3924"></path>
                    <path d="M501.76 522.24h61.44v61.44h-61.44z" fill="#FFB217"></path>
                    <path d="M563.2 522.24h61.44v61.44h-61.44zM501.76 583.68h61.44v61.44h-61.44zM563.2 583.68h61.44v61.44h-61.44z" fill="#FF3924"></path>
                    <path d="M624.64 280.576h61.44v61.44h-61.44z" fill="#FFB217"></path>
                    <path d="M624.64 339.968h61.44v61.44h-61.44z" fill="#FF3924"></path>
                    <path d="M684.032 339.968h61.44v61.44h-61.44z" fill="#FFB217"></path>
                    <path d="M624.64 401.408h61.44v61.44h-61.44z" fill="#FF3924"></path>
                    <path d="M684.032 401.408h61.44v61.44h-61.44z" fill="#FFB217"></path><path d="M624.64 462.848h61.44v61.44h-61.44z" fill="#FF3924"></path>
                    <path d="M684.032 462.848h61.44v61.44h-61.44z" fill="#FF3924"></path><path d="M624.64 522.24h61.44v61.44h-61.44z" fill="#FF3924"></path>
                    <path d="M684.032 522.24h61.44v61.44h-61.44zM624.64 583.68h61.44v61.44h-61.44z" fill="#FF3924"></path>
                    <path d="M684.032 583.68h61.44v61.44h-61.44zM260.096 645.12h61.44v61.44h-61.44z" fill="#FFB217"></path>
                    <path d="M319.488 645.12h61.44v61.44h-61.44zM380.928 645.12h61.44v61.44h-61.44z" fill="#FF3924"></path>
                    <path d="M319.488 704.512h61.44v61.44h-61.44zM380.928 704.512h61.44v61.44h-61.44z" fill="#FFB217"></path>
                    <path d="M442.368 645.12h61.44v61.44h-61.44z" fill="#FF3924"></path>
                    <path d="M442.368 704.512h61.44v61.44h-61.44z" fill="#FF3924"></path>
                    <path d="M501.76 645.12h61.44v61.44h-61.44zM563.2 645.12h61.44v61.44h-61.44z" fill="#FF3924"></path>
                    <path d="M501.76 704.512h61.44v61.44h-61.44z" fill="#FF3924"></path>
                    <path d="M563.2 704.512h61.44v61.44h-61.44z" fill="#FFB217"></path>
                    <path d="M624.64 645.12h61.44v61.44h-61.44z" fill="#FF3924"></path>
                    <path d="M684.032 645.12h61.44v61.44h-61.44z" fill="#FFB217"></path>
                    <path d="M624.64 704.512h61.44v61.44h-61.44zM745.472 462.848h61.44v61.44h-61.44z" fill="#FFB217"></path>
                    <path d="M745.472 522.24h61.44v61.44h-61.44zM442.368 765.952h61.44v61.44h-61.44z" fill="#FFB217"></path>
                    <path d="M501.76 765.952h61.44v61.44h-61.44z" fill="#FFB217"></path>
                </svg>
                <p className="flow">Did You Know?</p>
            </div>
            <div onClick={() => askAdvice()} className="opt wd isFlex clk">
                <svg viewBox="0 0 1024 1024" fill="#e31f1f">
                    <path d="M473.088 282.624h61.44v61.44h-61.44z" fill="#009944"></path>
                    <path d="M532.48 223.232h61.44v61.44h-61.44z" fill="#009944"></path>
                    <path d="M411.36128 404.6848v-61.44h61.44v61.44z" fill="#BDFF9F"></path>
                    <path d="M350.63808 405.4016v-61.44h61.44v61.44zM473.088 344.064h61.44v61.44h-61.44z" fill="#BDFF9F"></path>
                    <path d="M532.48 344.064h61.44v61.44h-61.44zM593.92 344.064h61.44v61.44h-61.44zM229.376 526.336h61.44v61.44h-61.44zM229.376 464.896h61.44v61.44h-61.44zM290.816 405.504h61.44v61.44h-61.44z" fill="#BDFF9F"></path>
                    <path d="M350.208 405.504h61.44v61.44h-61.44z" fill="#BDFF9F"></path>
                    <path d="M290.816 464.896h61.44v61.44h-61.44z" fill="#BDFF9F"></path>
                    <path d="M350.208 464.896h61.44v61.44h-61.44zM411.648 405.504h61.44v61.44h-61.44zM473.088 405.504h61.44v61.44h-61.44z" fill="#BDFF9F"></path>
                    <path d="M411.648 464.896h61.44v61.44h-61.44zM473.088 464.896h61.44v61.44h-61.44z" fill="#BDFF9F"></path>
                    <path d="M532.48 405.504h61.44v61.44h-61.44zM593.92 405.504h61.44v61.44h-61.44z" fill="#BDFF9F"></path>
                    <path d="M532.48 464.896h61.44v61.44h-61.44zM593.92 464.896h61.44v61.44h-61.44zM229.376 587.776h61.44v61.44h-61.44z" fill="#BDFF9F"></path>
                    <path d="M229.376 647.168h61.44v61.44h-61.44zM290.816 526.336h61.44v61.44h-61.44z" fill="#BDFF9F"></path><path d="M350.208 526.336h61.44v61.44h-61.44zM290.816 587.776h61.44v61.44h-61.44z" fill="#BDFF9F"></path>
                    <path d="M350.208 587.776h61.44v61.44h-61.44zM411.648 526.336h61.44v61.44h-61.44zM473.088 526.336h61.44v61.44h-61.44zM411.648 587.776h61.44v61.44h-61.44zM473.088 587.776h61.44v61.44h-61.44z" fill="#BDFF9F"></path>
                    <path d="M532.48 526.336h61.44v61.44h-61.44zM593.92 526.336h61.44v61.44h-61.44zM532.48 587.776h61.44v61.44h-61.44zM593.92 587.776h61.44v61.44h-61.44zM655.36 405.504h61.44v61.44h-61.44z" fill="#BDFF9F"></path>
                    <path d="M655.36 464.896h61.44v61.44h-61.44zM714.752 526.336h61.44v61.44h-61.44z" fill="#BDFF9F"></path>
                    <path d="M714.752 464.896h61.44v61.44h-61.44zM655.36 526.336h61.44v61.44h-61.44zM714.752 587.776h61.44v61.44h-61.44z" fill="#BDFF9F"></path>
                    <path d="M655.36 587.776h61.44v61.44h-61.44z" fill="#BDFF9F"></path>
                    <path d="M714.752 647.168h61.44v61.44h-61.44zM290.816 647.168h61.44v61.44h-61.44z" fill="#BDFF9F"></path>
                    <path d="M350.208 647.168h61.44v61.44h-61.44zM350.208 708.608h61.44v61.44h-61.44z" fill="#BDFF9F"></path>
                    <path d="M290.816 708.608h61.44v61.44h-61.44zM411.648 647.168h61.44v61.44h-61.44zM473.088 647.168h61.44v61.44h-61.44zM411.648 708.608h61.44v61.44h-61.44zM473.088 708.608h61.44v61.44h-61.44z" fill="#BDFF9F"></path>
                    <path d="M532.48 647.168h61.44v61.44h-61.44zM593.92 647.168h61.44v61.44h-61.44zM532.48 708.608h61.44v61.44h-61.44zM593.92 708.608h61.44v61.44h-61.44zM655.36 647.168h61.44v61.44h-61.44zM655.36 708.608h61.44v61.44h-61.44zM411.648 770.048h61.44v61.44h-61.44zM473.088 770.048h61.44v61.44h-61.44z" fill="#BDFF9F"></path>
                    <path d="M532.48 770.048h61.44v61.44h-61.44z" fill="#BDFF9F"></path>
                </svg>
                <p className="flow">A Little Advice</p>
            </div>
            <div onClick={() => askActivity()} className="opt wd isFlex clk">
                <svg viewBox="0 0 1024 1024" fill="#000000">
                    <path d="M444.416 219.136h61.44v61.44h-61.44zM505.856 219.136h61.44v61.44h-61.44zM382.976 280.576h61.44v61.44h-61.44z" fill="#004900"></path>
                    <path d="M323.584 339.968h61.44v61.44h-61.44z" fill="#004900"></path>
                    <path d="M382.976 339.968h61.44v61.44h-61.44zM444.416 280.576h61.44v61.44h-61.44zM505.856 280.576h61.44v61.44h-61.44z" fill="#004900"></path>
                    <path d="M444.416 339.968h61.44v61.44h-61.44zM505.856 339.968h61.44v61.44h-61.44z" fill="#004900"></path>
                    <path d="M565.248 280.576h61.44v61.44h-61.44z" fill="#004900"></path>
                    <path d="M565.248 339.968h61.44v61.44h-61.44zM626.688 339.968h61.44v61.44h-61.44zM262.144 462.848h61.44v61.44h-61.44zM323.584 401.408h61.44v61.44h-61.44z" fill="#004900"></path>
                    <path d="M382.976 401.408h61.44v61.44h-61.44zM323.584 462.848h61.44v61.44h-61.44z" fill="#004900"></path>
                    <path d="M382.976 462.848h61.44v61.44h-61.44zM444.416 401.408h61.44v61.44h-61.44zM505.856 401.408h61.44v61.44h-61.44zM444.416 462.848h61.44v61.44h-61.44zM505.856 462.848h61.44v61.44h-61.44z" fill="#004900"></path>
                    <path d="M565.248 401.408h61.44v61.44h-61.44zM626.688 401.408h61.44v61.44h-61.44zM565.248 462.848h61.44v61.44h-61.44zM626.688 462.848h61.44v61.44h-61.44z" fill="#004900"></path>
                    <path d="M262.144 522.24h61.44v61.44h-61.44zM262.144 583.68h61.44v61.44h-61.44zM323.584 522.24h61.44v61.44h-61.44z" fill="#003000"></path>
                    <path d="M382.976 522.24h61.44v61.44h-61.44zM323.584 583.68h61.44v61.44h-61.44z" fill="#003000"></path>
                    <path d="M382.976 583.68h61.44v61.44h-61.44z" fill="#003000"></path>
                    <path d="M444.416 522.24h61.44v61.44h-61.44zM505.856 522.24h61.44v61.44h-61.44zM444.416 583.68h61.44v61.44h-61.44zM505.856 583.68h61.44v61.44h-61.44z" fill="#003000"></path>
                    <path d="M565.248 522.24h61.44v61.44h-61.44z" fill="#003000"></path>
                    <path d="M626.688 522.24h61.44v61.44h-61.44z" fill="#003000"></path>
                    <path d="M565.248 583.68h61.44v61.44h-61.44z" fill="#003000"></path>
                    <path d="M626.688 583.68h61.44v61.44h-61.44z" fill="#003000"></path>
                    <path d="M688.128 462.848h61.44v61.44h-61.44z" fill="#004900"></path>
                    <path d="M688.128 522.24h61.44v61.44h-61.44zM688.128 583.68h61.44v61.44h-61.44zM323.584 645.12h61.44v61.44h-61.44z" fill="#003000"></path>
                    <path d="M382.976 645.12h61.44v61.44h-61.44z" fill="#003000"></path>
                    <path d="M382.976 704.512h61.44v61.44h-61.44z" fill="#003000"></path>
                    <path d="M323.584 704.512h61.44v61.44h-61.44zM626.688 704.512h61.44v61.44h-61.44z" fill="#003000"></path>
                    <path d="M444.416 645.12h61.44v61.44h-61.44zM505.856 645.12h61.44v61.44h-61.44z" fill="#003000"></path>
                    <path d="M444.416 704.512h61.44v61.44h-61.44zM505.856 704.512h61.44v61.44h-61.44z" fill="#003000"></path>
                    <path d="M565.248 645.12h61.44v61.44h-61.44z" fill="#003000"></path>
                    <path d="M626.688 645.12h61.44v61.44h-61.44zM565.248 704.512h61.44v61.44h-61.44zM444.416 765.952h61.44v61.44h-61.44zM505.856 765.952h61.44v61.44h-61.44z" fill="#003000"></path>
                </svg>
                <p className="flow">Nothing to do? Try this</p>
            </div>
            {info.loading && <Loading />}
            <Alert msg={info.msg} typ={info.typ} setMsg={setInfo} />
            {info.pop && <Pop line1={info.line1} line2={info.line2} btn={info.btn} setInfo={setInfo} name={info.name} />}
        </div>
    )
}