import "./contact.css";

function Contact() {
    const handleSubmit = (event) => {
        event.preventDefault();
    };

    return (
        <section className="contact-section" id="contact">
            <div className="contact-wrapper">
                <div className="contact-card">
                    <div className="contact-info">
                        <span className="section-label">Contact</span>
                        <h2>Let's build something together.</h2>
                        <p>
                            I am open to new opportunities, freelance work, and collaborations.
                            Send a message and I will get back to you soon.
                        </p>

                        <div className="contact-details">
                            <div className="detail-card">
                                <span>Email</span>
                                <div>
                                    <p className="detail-title">Email</p>
                                    <p>parasu917634@gmail.com</p>
                                </div>
                            </div>
                            <div className="detail-card">
                                <span>Call</span>
                                <div>
                                    <p className="detail-title">Phone</p>
                                    <p>+91 9176348967</p>
                                </div>
                            </div>
                            <div className="detail-card">
                                <span>Place</span>
                                <div>
                                    <p className="detail-title">Location</p>
                                    <p>India</p>
                                </div>
                            </div>
                        </div>

                        <div className="social-links">
                            <a href="https://github.com/prsrmnaks-tech" target="_blank" rel="noreferrer">GitHub</a>
                            <a href="https://www.linkedin.com/in/parasu-raman-b250003b6" target="_blank" rel="noreferrer">LinkedIn</a>
                            
                        </div>
                    </div>

                    <div className="contact-form-card">
                        <h2>Send a message</h2>
                        <form onSubmit={handleSubmit}>
                            <label>
                                Name
                                <input type="text" placeholder="Your Name" />
                            </label>
                            <label>
                                Email
                                <input type="email" placeholder="Your Email" />
                            </label>
                            <label>
                                Message
                                <textarea placeholder="Your Message" />
                            </label>
                            <button type="submit">Send Message</button>
                        </form>
                    </div>
                </div>
            </div>
        </section>
    );
}

export default Contact;
