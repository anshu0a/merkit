import "../../../css/merkit/profile/socal.css";
const SERVER = import.meta.env.VITE_BACKEND_SERVER;

import {
    FaGithub, FaLinkedin, FaFacebook, FaInstagram, FaReddit, FaDiscord,
    FaTelegram, FaWhatsapp, FaSnapchat, FaPinterest, FaTumblr, FaTrash, FaLink
} from "react-icons/fa";
import { FaXTwitter, FaThreads, FaPlus, FaAngleLeft } from "react-icons/fa6";

import { useState } from "react";
import api from "../../../help/api"
import LoadingBtn from "../../../help/register/LoadingBtn"
import Alert from "../../../help/Alert"

const socialIcons = {
    Linkedin: [FaLinkedin, "#0091ff"],
    Github: [FaGithub, "#181717"],
    Twitter: [FaXTwitter, "#000000"],
    Discord: [FaDiscord, "#5865F2"],
    Pinterest: [FaPinterest, "#E60023"],
    Whatsapp: [FaWhatsapp, "#25D366"],
    Telegram: [FaTelegram, "#229ED9"],
    Tumblr: [FaTumblr, "#36465D"],
    Snapchat: [FaSnapchat, "#d0c200"],
    Facebook: [FaFacebook, "#1877F2"],
    Reddit: [FaReddit, "#FF4500"],
    Threads: [FaThreads, "#000000"],
    Instagram: [FaInstagram, "#E4405F"]
};

export default function Socal({ socalLink , konHo}) {
    const userId = JSON.parse(window.localStorage.getItem("user")).id

    const [extra, setExtra] = useState({
        pop: false,
        page: 1,
        req: { name: "", link: "" },
        links: socalLink,
        msg: "",
        loading: false,
        typ: ""


    })

    const handleReq = (e) => {
        const { name, value } = e.target;
        setExtra(prev => ({ ...prev, req: { ...prev.req, [name]: value } }));
    };




    async function addLinks() {
        try {
            if (extra.loading) return;
            if (extra.req.name.trim() === "") return setExtra(pre => ({ ...pre, msg: "Select platform name", typ: "wr" }));
            if (extra.req.link.trim() === "") return setExtra(pre => ({ ...pre, msg: "Enter platform URL", typ: "wr" }));

            const link = extra.req.link.trim();

            let url;

            try {
                url = new URL(/^https?:\/\//i.test(link) ? link : `https://${link}`);
            } catch {
                return setExtra(pre => ({ ...pre, msg: "Enter a valid URL", typ: "wr" }));
            }

            if (!["http:", "https:"].includes(url.protocol)) return setExtra(pre => ({ ...pre, msg: "Only HTTP or HTTPS URLs are allowed", typ: "wr" }));


            setExtra((pre) => ({ ...pre, loading: true, msg: "", typ: "" }))
            const res = await api.get(`${SERVER}/users/socallink?name=${extra.req.name}&link=${extra.req.link}`);
            if (res.data.success) setExtra((pre) => ({ ...pre, links: [...pre.links, [extra.req.name, extra.req.link]], msg: res.data.message, typ: "su" }))
        } catch (e) {
            console.log("profile Error: ", e);
            setExtra((pre) => ({ ...pre, msg: e.message || "Server Side Error", typ: "er" }))

        } finally {
            setExtra((pre) => ({ ...pre, loading: false, page: 1 }))

        }
    }

    async function deleteLinks(name) {
        try {
            if (extra.loading) return;

            setExtra((pre) => ({ ...pre, loading: true, msg: "", typ: "" }));
            const res = await api.delete(`${SERVER}/users/socallink?name=${encodeURIComponent(name)}`);
            console.log(res.data);
            if (res.data.success) setExtra((pre) => ({ ...pre, msg: res.data.message, typ: "su", links: pre.links.filter(([mn]) => mn !== name) }));


        } catch (e) {
            console.log("profile Error: ", e);
            setExtra((pre) => ({ ...pre, msg: e.message || "Server Side Error", typ: "er" }));

        } finally {
            setExtra((pre) => ({ ...pre, loading: false }));
        }
    }


    return (
        <>
            <div className="socal isFlex ">
                {
                    extra.links.map((one, index) => {
                        const [Icon, color] = socialIcons[one[0]] || [FaLink, "#777"];

                        return (
                            <a href={one[1]} target="_blank" className="prt isFlex clk" key={index}>
                                <Icon size={18} color={color} />
                                <p className="glass">{one[0]}</p>
                            </a>
                        );
                    })
                }
                {
                    userId === konHo  &&
                    <div onClick={() => setExtra((pre) => ({ ...pre, pop: true }))} className="prt prtAdd isFlex clk">
                        <FaPlus size={13} color="#fcfafa" />
                    </div>
                }
            </div>
            {
                extra.pop &&
                <div onClick={() => setExtra((pre) => ({ ...pre, pop: false, page: 1, msg: "" }))} className="opo glass wd isFlex">
                    <div onClick={(e) => e.stopPropagation()} className="boxu wd">
                        <div className="tux isFlex wd">
                            <h3> <div onClick={() => setExtra((pre) => ({ ...pre, page: 1, pop: false, msg: "" }))} className="clk isFlex">
                                <FaAngleLeft size={16} />
                            </div>
                                <span>Link your accounts</span>
                            </h3>
                            {extra.page == 1 && <div onClick={() => setExtra((pre) => ({ ...pre, page: 2, req: { name: "", link: "" } }))} className="addLink clk">Link</div>}
                        </div>
                        {
                            extra.page == 1 ?
                                <div className="mnPrt isFlex wd">
                                    {
                                        extra.links.length != 0 ?

                                            extra.links.map((one, ind) => {
                                                const [Icon, color] = socialIcons[one[0]] || [FaLink, "#777"];

                                                return <div key={ind} className="onePrt wd isFlex">
                                                    <div className="prt isFlex">
                                                        <Icon size={18} color={color} />
                                                        <p className="flow">{one[1]}</p>
                                                    </div>
                                                    {
                                                        !extra.loading &&
                                                        <div onClick={() => deleteLinks(one[0])} className="remv isFlex optx clk">
                                                            <FaTrash color="red" />
                                                        </div>
                                                    }
                                                </div>
                                            })
                                            :
                                            <div className="empt wd isFlex">
                                                <img className="img" src="/svg/capsule/empty1.svg" alt="empty" />
                                                <p>Empty</p>
                                            </div>
                                    }
                                </div>
                                :
                                <div className="mnPrt isFlex wd">
                                    <select name="name" value={extra.req.name} onChange={handleReq}  >
                                        <option value="" disabled>  Select platform  </option>
                                        {
                                            Object.keys(socialIcons)
                                                .filter(platform =>
                                                    !extra.links.some(
                                                        one => one[0].toLowerCase() === platform.toLowerCase()
                                                    )
                                                )
                                                .map(platform => (
                                                    <option key={platform} value={platform}> {platform}</option>
                                                ))
                                        }

                                        <option value="others">Others</option>
                                    </select>

                                    <input
                                        className="wd"
                                        type="text"
                                        name="link"
                                        value={extra.req.link}
                                        onChange={handleReq}
                                        placeholder="Enter platform URL . . ."
                                    />
                                    <div className="btndivv wd isFlex">
                                        <div onClick={() => setExtra((pre) => ({ ...pre, page: 1 }))} className="bx clk">Back</div>
                                        {
                                            !extra.loading ?
                                                <div onClick={() => addLinks()} className="bx bx2 clk">Save</div>
                                                :
                                                <LoadingBtn loadTyp="9" />

                                        }
                                    </div>
                                </div>


                        }
                    </div>
                    <Alert msg={extra.msg} setMsg={setExtra} typ={extra.typ} />
                </div>
            }
        </>
    )
}



