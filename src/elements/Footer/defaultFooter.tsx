//! Copyright Eeveedose 2026. All rights reserved.

import "./footer.scss"

function DefaultFooter() {
    return (
        <div className="footer-container">
            <hr />
            <h4>Eevee &#x2022; 2026</h4>
            <div className="footer-contact-holder">
                <h5><a href="https://github.com/eeveedose">Github</a> &#x2022; <a href="https://twitter.com/puppynuff">Twitter</a> &#x2022; <a href="mailto:puppynuff@gmail.com">Email</a></h5>
            </div>

            <h5>Built with React &#x2022; &copy; 2026 eeveedose</h5>
            <h5>All rights reserved; unless otherwise stated.</h5>

            <h5>Inspired by <a href="http://bettermotherfuckingwebsite.com/">Better Motherfucking Website</a> and <a href="https://angelkawaii.com/en">AngelKawaii</a></h5>
        </div>
    )
}


export default DefaultFooter;