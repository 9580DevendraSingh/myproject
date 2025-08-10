import React from "react";
import './Footer.css';

function Footer(){
    return(
        <>
        <footer className="footer">
      <div className="footer-container">

        {/* Column 1: Logo */}
        <div className="footer-col">
          <img src="/logo192.png" alt="SkillBridge Logo" className="footer-logo" />
          <p className="footer-tagline">symbol of a good beginning</p>
        </div>

        {/* Column 2: Address */}
        <div className="footer-col">
          <h3>SkillBridge</h3>
          <p><strong>Address</strong></p>
          <p>📍 B-606, Sujan Vihar, Sector-43,<br /> Gurugram, Haryana - 122002</p>
          <p>✉️ hr@SkillBridge.com</p>
        </div>

        {/* Column 3: Quick Links */}
        <div className="footer-col">
          <h3>Quick Links</h3>
          <ul>
            <li><a href="#">› About Us</a></li>
            <li><a href="#">› Contact Us</a></li>
            <li><a href="#">› Our Services</a></li>
            <li><a href="#">› Terms & Condition</a></li>
          </ul>
        </div>

        {/* Column 4: Newsletter */}
        <div className="footer-col">
          <h3>Newsletter</h3>
          <p>Dolor amet sit justo amet elitr clita ipsum elit est.</p>
          <div className="newsletter-form">
            <input type="email" placeholder="Your email" />
            <button>SignUp</button>
          </div>
        </div>

      </div>

      <div className="footer-bottom">
        <p>© SkillBridge. All Right Reserved.</p>
        <p>Designed By <a href="#">DSA TEAM</a></p>
      </div>
    </footer>
        </>
    )
}
export default Footer;