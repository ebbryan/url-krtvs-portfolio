export function Footer() {
  return (
    <footer className="flex flex-wrap justify-between gap-2 pb-10 pt-5 text-sm text-muted-foreground">
      <span>© {new Date().getFullYear()} Your Name · Video Editor</span>
      <a href="#">Back to top ↑</a>
    </footer>
  );
}
