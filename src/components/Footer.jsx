export default function Footer() {
  const year = new Date().getFullYear();
  return (
    <footer className="footer">
      <span>© {year} Mohammed Zakwan</span>
      <a href="#top">Back to top</a>
    </footer>
  );
}
