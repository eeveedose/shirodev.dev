//! Copyright Eeveedose 2026. All rights reserved.

import "./header.scss"

function PersonalHeader() {
    return (
        <div className="header-container">
            <link rel="shortcut icon" href="/images/Shiro.ico" type="image/x-icon" />
            <h2 className="webTitle"><a href="/personal" className="link">Shiro</a></h2>

            <div className="header-button-holder">
                <h3 className="header-button"><a href="/personal" className="link">Home</a></h3>
                <h3 className="header-button"><a>Blogs</a></h3>
                <h3 className="header-button"><a>Interests</a></h3>
            </div>
        </div>
    )
}


export default PersonalHeader;