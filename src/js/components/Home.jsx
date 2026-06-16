import React from "react";
import ReactDOM from "react-dom/client";
import SecondsCounter from "./SecondsCounter";

let seconds = 0;

const Home = () => {
    return (
        <div className="text-center">
            <SecondsCounter seconds={seconds} />
        </div>
    );
};

setInterval(() => {
    seconds++;
    ReactDOM.createRoot(document.querySelector("#root")).render(<Home />);
}, 1000);

export default Home;