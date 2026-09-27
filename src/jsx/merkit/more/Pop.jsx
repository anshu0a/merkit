import "../../../css/merkit/more-css/pop.css"

export default function Pop({ btn, line1, line2, setInfo, name }) {
    function close(e) {


    }
    return (
        <div onClick={() => setInfo((pre) => ({ ...pre, pop: false }))} className="popxu isFlex wd glass">
            <div onClick={(e) => e.stopPropagation()} className="boxPrt isFlex wd">
                <p>{line1}
                    {line2 != "" && <>
                        <br />
                        <span>{line2}</span>
                    </>}
                </p>
                {name && <i>~{name}</i>}
                <div onClick={() => setInfo((pre) => ({ ...pre, pop: false }))} className="btu clk">{btn}</div>
            </div>
        </div>
    )
}