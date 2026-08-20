function Footer({ email }) {
  return <footer className="footer"><p>Contact: <a href={`mailto:${email}`}>{email}</a></p><p>© 2026 Student Portfolio. Built with React.</p></footer>
}

export default Footer
