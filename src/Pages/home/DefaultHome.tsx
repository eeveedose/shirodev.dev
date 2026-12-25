//! Copyright Eeveedose 2026. All rights reserved.

import "./home.scss";

function DefaultHome() {
    return (
        <div className="home-container">
            <title>Eevee &#x2022; About</title>
            <img src="https://gravatar.com/avatar/14a53551a9d37dad57341a08dcffba5f76f98828d8d63efc5993103ba8b4fc13" alt="Eevee pfp" className="pfp" />
            <h1>Eevee </h1>
            <h3>Net Angel &#x2022; 19</h3>
            <h4>IT Specialist @ Wolf & Mermaid - LANL</h4>
            <h2>Backend Dev &#x2022; CS Major</h2>
            <p>C &#x2022; Typescript &#x2022; Linux &#x2022; Systems Programming &#x2022; Web Development</p>
            <p>Univeristy Of New Mexico - Los Alamos</p>

            <hr />

            <h3>Interests:</h3>
            <h4>Backend Development &#x2022; Systems Programming &#x2022; Web Development</h4>

            {/* I know this is a bit of a hack, but it helps keep things consistent */}
            <p className="spacer">&nbsp;</p>
            <h3>Currently Working on: <a href="https://github.com/eeveedose/NSOS">NSOS</a>.</h3>
            <p>Hobby operating system for Raspberry Pi, based upon WINDOSE 20.</p>
            <p>C &#x2022; ASM &#x2022; x86-64 &#x2022; ARM64 &#x2022; ARM32</p>
            <p>Not affiliated with WSS Playground or any other company.</p>
            <p><a id="secret" href="./personal">˚ʚ ♡ Secret ♡ ɞ˚</a></p>
            <p>&nbsp;</p>
            <p>&nbsp;</p>
        </div>
    )
}


export default DefaultHome;