import "../../../../css/merkit/home/index-css/tab.css"
import { useNavigate } from "react-router-dom";
import OneTab from "./OneTab";


export default function Index({ fun, setNoti }) {
    const navigate = useNavigate();

    return (
        <div className="indexx isFlex">
            <OneTab name="Home" fn1={fun} fn2={() => { navigate("/merkit/home"); setNoti((pre) => ({ ...pre, open: false })); }} />
            <OneTab name="Explore" fn1={fun} fn2={() => { navigate("/merkit/explore"); setNoti((pre) => ({ ...pre, open: false })); }} />
            <OneTab name="Create" fn1={fun} fn2={() => { navigate("/merkit/create"); setNoti((pre) => ({ ...pre, open: false })); }} />
            <OneTab name="Bot" fn1={fun} fn2={() => { navigate("/merkit/bot/new"); setNoti((pre) => ({ ...pre, open: false })); }} />
            <OneTab name="Notifications" fn1={fun} fn2={() => setNoti((pre) => ({ ...pre, open:!pre.open}))} />
            <OneTab name="Works" fn1={fun} fn2={() => { navigate("/merkit/works"); setNoti((pre) => ({ ...pre, open: false })); }} />
            <OneTab name="More" fn1={fun} fn2={() => { navigate("/merkit/more"); setNoti((pre) => ({ ...pre, open: false })); }} />
        </div>
    );
}