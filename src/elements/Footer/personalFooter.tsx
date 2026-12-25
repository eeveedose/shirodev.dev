//! Copyright Eeveedose 2026. All rights reserved.

import "./footer.scss"

function PersonalFooter() {
    return (
        <div className="footer-container">
            <hr />
            <h4>Shiro</h4>
            <div className="footer-contact-holder">
                <h5><a href="https://discord.com/users/678788394519756800">Discord</a> &#x2022; <a href="https://twitter.com/nsos">Twitter</a></h5>
            </div>

            <h5>Built with react &#x2022; &copy; 2026 eeveedose</h5>
            <h5>All rights reserved.</h5>
            <h5>Inspired by <a href="http://bettermotherfuckingwebsite.com/">Better Motherfucking Website</a> and <a href="https://angelkawaii.com/en">AngelKawaii</a></h5>
        </div>
    )
}


export default PersonalFooter;