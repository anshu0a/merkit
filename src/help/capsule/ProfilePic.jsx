import { useState } from "react"
import "../../css/help-css/profilePic.css"

import { randomColor } from "../merkit/nav"
import {
    FaUserCircle,

} from "react-icons/fa";

export default function ProfilePic({ url, name, prt }) {
    const [data, setData] = useState({ profileErr: !url, clr: randomColor() })


    if (data.profileErr && prt)
        return (
            <FaUserCircle size={"100%"} color="#d0caff" />
        )

    if (data.profileErr)
        return (
            <div style={{ color: data.clr[0], backgroundColor: data.clr[1] }} className="iimx isFlex"   >
                {name.charAt(0).toUpperCase()}
            </div>
        )

    return (
        <img
            className="iimx img"
            src={url}
            alt={name}
            onError={() => {
                setData(pre => ({ ...pre, profileErr: true }))
            }}
        />
    )
}