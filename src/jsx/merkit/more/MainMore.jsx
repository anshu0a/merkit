import "../../../css/merkit/more-css/mainMore.css"
import Logs from "./Logs"
import Options from "./Options"

export default function MainMore() {
    return (
        <div className="mainMore isFlex">
            <p className="wd">Options</p>
            <Options />
            <p className="wd">Logs</p>
            <Logs />
        </div>
    )
}