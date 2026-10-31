export default function Footer() {
  const year = new Date().getFullYear();

  return (
    <footer className="footer">
      <div className="footer-inner">
        <span className="footer-name">Mohammed Zakwan</span>
        <span className="mono">Bengaluru, India</span>
        <span className="mono">© {year}</span>
        <a href="#top">Back to top</a>
      </div>
    </footer>
  );
}
