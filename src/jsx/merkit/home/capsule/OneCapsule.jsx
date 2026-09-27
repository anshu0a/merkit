import "../../../../css/merkit/home/capsule-css/mainCapsule.css"
import axios from "axios";
import { useState, useEffect } from "react";
import { tymRemain, timeAgo } from "../../../../help/time"
import { getOneThumbnail } from "../../../../help/capsule/thumbnail"
import ProfilePic from "../../../../help/capsule/ProfilePic";

export default function OneCapsule({ data }) {
    const [extra, setExtra] = useState({
        location: "",
        timeLeft: tymRemain(data.openDate),
        thumbnail: getOneThumbnail(),
        profileErr: true,
        attachments: data.attachments.split(",")
    });

    useEffect(() => {
        getLocationName();
    }, [])

    async function getLocationName() {
        try {
            const res = await axios.get(`https://nominatim.openstreetmap.org/reverse`, { params: { lat: data.latitude, lon: data.longitude, format: "json" }, headers: { "Accept-Language": "en" } });

            const address = res.data.address;

            const city = address.city || address.town || address.village || address.municipality || "";
            const district = address.county || address.state_district || "";
            const country = address.country || "";

            const locx = [district, city, country].filter(Boolean).join(", ");

            setExtra((pre) => ({ ...pre, location: locx || "Location unavailable" }));

        } catch (error) {
            console.log(error);
            setExtra((pre) => ({ ...pre, location: "Location unavailable" }));
        }
    }


    return (
        <div className="oneCapsule isFlex wd">
            <div className="sect wd isFlex">
                <div className="picu">
                    <img className="img" src={data.thumbnail?.secureUrl || extra.thumbnail} onError={(e) => { e.currentTarget.src = extra.thumbnail; }} />
                    <p className="ttl glass flow">{timeAgo(data.createdAt)}</p>
                    <div className="usext isFlex glass">
                        <div className="imgDiv">
                            <ProfilePic url={data.profilepic} name={data.username} />
                        </div>
                        <div className="nming isFlex">
                            <p className="useu flow">{data.username}</p>
                            <p className="locu flow">{data.location || extra.location}</p>
                        </div>
                    </div>
                </div>
                <div className="infou isFlex">
                    <p className="ttlu wd flow">{data.title}</p>
                    <p className="decx wd">{data.description} &nbsp; <i>~{data.name}</i></p>
                    <div className="isFlex wd attachBox">

                    </div>
                    {extra?.attachments != "" &&
                        <p className="pppuuu">
                            This Capsule contain -&nbsp;
                            {
                                extra.attachments.map((one, index) => {
                                    const [count, type] = one.split(".")

                                    return (
                                     <span key={index}>  {count} {type} </span>
                                    )
                                })
                            }
                        </p>
                    }
                    <div className="extrabox isFlex wd">

                        {!extra.timeLeft ?
                            <div className="timup opn clk">Open Capsule</div>
                            :
                            <div className="timup cls">{extra.timeLeft} left to open</div>
                        }
                        {
                            (data.longitude && data.latitude) &&
                            <div onClick={() => window.location.href = `/merkit/explore/map?lo=${data.longitude}&la=${data.latitude}`} className="clLoc isFlex clk">
                                <svg viewBox="0 0 24 24" fill="none" >
                                    <path d="M6 8.10747C6 4.73441 8.68629 2 12 2C15.3137 2 18 4.73441 18 8.10747C18 11.4541 16.085 15.3593 13.0972 16.7558C12.4007 17.0814 11.5993 17.0814 10.9028 16.7558C7.91499 15.3593 6 11.4541 6 8.10747ZM12 10C13.1046 10 14 9.10457 14 8C14 6.89543 13.1046 6 12 6C10.8954 6 10 6.89543 10 8C10 9.10457 10.8954 10 12 10Z" fill="#1C274C"></path> <path opacity="0.5" d="M3.62731 14.5343C3.88455 14.8589 3.82989 15.3306 3.50523 15.5879C2.93157 16.0424 2.75 16.443 2.75 16.75C2.75 16.993 2.86028 17.2881 3.19064 17.6296C3.52438 17.9747 4.04582 18.3252 4.75556 18.6471C6.00981 19.2159 7.74351 19.6466 9.75 19.8343V19.375C9.75 19.0807 9.9221 18.8137 10.1901 18.6921C10.4581 18.5705 10.7724 18.6168 10.9939 18.8106L12.4939 20.1231C12.6566 20.2655 12.75 20.4713 12.75 20.6875C12.75 20.9038 12.6566 21.1095 12.4939 21.252L10.9939 22.5645C10.7724 22.7582 10.4581 22.8046 10.1901 22.683C9.9221 22.5614 9.75 22.2943 9.75 22V21.3404C7.56512 21.1487 5.60927 20.6814 4.13599 20.0132C3.32214 19.644 2.62069 19.198 2.11244 18.6725C1.60081 18.1435 1.25 17.494 1.25 16.75C1.25 15.7998 1.81667 15.012 2.5737 14.4122C2.89836 14.1549 3.37008 14.2096 3.62731 14.5343ZM20.3727 14.5343C20.6299 14.2096 21.1016 14.1549 21.4263 14.4122C22.1833 15.012 22.75 15.7998 22.75 16.75C22.75 18.1281 21.5819 19.1606 20.2034 19.8514C18.7617 20.5738 16.791 21.0851 14.5756 21.3097C14.1635 21.3514 13.7956 21.0512 13.7538 20.6391C13.7121 20.227 14.0123 19.8591 14.4244 19.8173C16.522 19.6047 18.3014 19.1267 19.5314 18.5103C20.8246 17.8623 21.25 17.2067 21.25 16.75C21.25 16.443 21.0684 16.0424 20.4948 15.5879C20.1701 15.3306 20.1155 14.8589 20.3727 14.5343Z" fill="#1C274C"></path>
                                </svg>
                                <p>View on map.</p>
                            </div>
                        }

                    </div>


                </div>
            </div>
            <div className="sect2 wd isFlex">
                <div className="prtx llix2 isFlex clk ">
                    <svg viewBox="5 5 15 15"
                    // fill="red"
                    >
                        <path d="M12.4997 18.9911L9.5767 15.9911L6.6767 12.9911C5.10777 11.3331 5.10777 8.73809 6.6767 7.08009C7.44494 6.34175 8.48548 5.95591 9.54937 6.01489C10.6133 6.07387 11.6048 6.57236 12.2867 7.39109L12.4997 7.60009L12.7107 7.38209C13.3926 6.56336 14.3841 6.06487 15.448 6.00589C16.5119 5.94691 17.5525 6.33275 18.3207 7.07109C19.8896 8.72909 19.8896 11.3241 18.3207 12.9821L15.4207 15.9821L12.4997 18.9911Z" />
                    </svg>
                    <p>{data.likes} likes</p>
                </div>
                <div className="prtx vvix isFlex">
                    <svg viewBox="4 4 17 17"
                    // fill="none" 
                    >
                        <path d="M15.5 7.75C15.0858 7.75 14.75 8.08579 14.75 8.5C14.75 8.91421 15.0858 9.25 15.5 9.25V7.75ZM19.5 9.25C19.9142 9.25 20.25 8.91421 20.25 8.5C20.25 8.08579 19.9142 7.75 19.5 7.75V9.25ZM20.25 8.5C20.25 8.08579 19.9142 7.75 19.5 7.75C19.0858 7.75 18.75 8.08579 18.75 8.5H20.25ZM18.75 12.5C18.75 12.9142 19.0858 13.25 19.5 13.25C19.9142 13.25 20.25 12.9142 20.25 12.5H18.75ZM20.0303 9.03033C20.3232 8.73744 20.3232 8.26256 20.0303 7.96967C19.7374 7.67678 19.2626 7.67678 18.9697 7.96967L20.0303 9.03033ZM12.5 15.5L11.9697 16.0303C12.2626 16.3232 12.7374 16.3232 13.0303 16.0303L12.5 15.5ZM9.5 12.5L10.0303 11.9697C9.73744 11.6768 9.26256 11.6768 8.96967 11.9697L9.5 12.5ZM4.96967 15.9697C4.67678 16.2626 4.67678 16.7374 4.96967 17.0303C5.26256 17.3232 5.73744 17.3232 6.03033 17.0303L4.96967 15.9697ZM15.5 9.25H19.5V7.75H15.5V9.25ZM18.75 8.5V12.5H20.25V8.5H18.75ZM18.9697 7.96967L11.9697 14.9697L13.0303 16.0303L20.0303 9.03033L18.9697 7.96967ZM13.0303 14.9697L10.0303 11.9697L8.96967 13.0303L11.9697 16.0303L13.0303 14.9697ZM8.96967 11.9697L4.96967 15.9697L6.03033 17.0303L10.0303 13.0303L8.96967 11.9697Z" ></path>
                    </svg>
                    <p>{data.views} views</p>
                </div>
            </div>
        </div>
    )
}