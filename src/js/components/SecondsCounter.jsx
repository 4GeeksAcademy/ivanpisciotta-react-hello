import React from "react";

const SecondsCounter = (props) => {
    let totalSeconds = props.seconds;
    let hours = Math.floor(totalSeconds / 3600);
    let minutes = Math.floor((totalSeconds % 3600) / 60);
    let seconds = totalSeconds % 60;

    return (
        <div className="d-flex flex-column align-items-center justify-content-center" style={{minHeight: "100vh", backgroundColor: "#1a1a2e"}}>
            <i className="fas fa-clock fa-5x mb-4" style={{color: "#e94560"}}></i>
            <h1 style={{color: "white", fontSize: "4rem", fontFamily: "monospace"}}>
                {String(hours).padStart(2, '0')}:
                {String(minutes).padStart(2, '0')}:
                {String(seconds).padStart(2, '0')}
            </h1>
            <p style={{color: "#a0a0b0", fontSize: "1.2rem"}}>Time elapsed since page loaded</p>
        </div>
    );
};

export default SecondsCounter;