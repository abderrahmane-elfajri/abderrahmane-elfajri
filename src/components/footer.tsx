import Link from "next/link";

export function Footer() {
  return <footer className="footer"><div className="container footer-grid">
    <div><Link href="/" className="footer-name">Abderrahmane El Fajri</Link><p>Full-Stack Web Developer & Digital Growth Specialist. Building useful digital products and the systems that help them grow.</p><p className="muted">Casablanca, Morocco</p></div>
    <div><h2>Explore</h2><Link href="/work">Work</Link><Link href="/services">Services</Link><Link href="/about">About</Link><Link href="/contact">Contact</Link></div>
    <div><h2>Services</h2><Link href="/services">Web development</Link><Link href="/services">Social media</Link><Link href="/services">Meta Ads</Link><Link href="/services">Canva design</Link></div>
    <div><h2>Connect</h2><a href="mailto:abderrahmane.elfajri@gmail.com">Email</a><a href="https://github.com/abderrahmane-elfajri" target="_blank" rel="noreferrer">GitHub</a><a href="https://www.linkedin.com/in/abderrahmane-el-fajri/" target="_blank" rel="noreferrer">LinkedIn</a></div>
  </div><div className="container footer-bottom"><span>© {new Date().getFullYear()} Abderrahmane El Fajri</span><span><Link href="/privacy">Privacy</Link><Link href="/terms">Terms</Link></span></div></footer>;
}
