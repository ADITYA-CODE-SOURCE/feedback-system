function Footer() {
  return (
    <footer className="site-footer">
      <div className="site-footer__inner">
        <div>
          <h3>Feedback System</h3>
          <p>A feedback workspace for teams that care about clear product signals.</p>
        </div>
        <div className="site-footer__meta">
          <span>Built with React, Express, MongoDB Atlas, JWT authentication, and Nodemailer.</span>
          <span>Includes user submissions, admin analytics, and development email previews.</span>
        </div>
      </div>
    </footer>
  );
}

export default Footer;
