import "../../../css/merkit/profile/about.css";
import Socal from "./Socal";
import ProfilePic from "../../../help/capsule/ProfilePic"

export default function About({ male , data }) {
    return (
        <section className="aboutt isFlex wd">
            <div className="prt wd isFlex ">
                <img className="bck wd img" src={`/svg/profile/backImg${male ? "2" : "1"}.svg`} alt="" />
                <div className="fnt isFlex">
                    <ProfilePic url={data.ProfilePic} name={data.name} prt={true} />
                </div>
            </div>
            <div className="prt2 wd isFlex">
                <div className="nmDiv">
                    <p className="hi">Hi, i'm <span>{data.name}</span></p>
                    <p className="usnm"><i>{data.username}</i></p>
                </div>
                <p style={{ whiteSpace: "pre-line" }}>
                    {data.bio !== null ? data.bio : "Just getting started on Merkit\n thoughts, and memories along the way. \nA little space to express myself, keep track of meaningful moments,\n and create memories that I can look back on someday."}
                </p>
                <Socal socalLink={data.SocalLinks} konHo={data.id}/>
                
            </div>
        </section>
    );
}