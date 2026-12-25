//! Copyright Eeveedose 2026. All rights reserved.

import "./header.scss"

function DefaultHeader() {
    return (
        <div className="header-container">
            <link rel="shortcut icon" href="/images/Eevee.ico" type="image/x-icon" />
            <h2 className="webTitle"><a href="/" className="link">Eevee</a></h2>

            <div className="header-button-holder">
                <h3 className="header-button"><a href="/" className="link">Home</a></h3>
                <h3 className="header-button"><a>Blogs</a></h3>
                <h3 className="header-button"><a>Projects</a></h3>
            </div>
        </div>
    )
}


export default DefaultHeader;