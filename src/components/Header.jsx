function Header({ name, themeColor }) {
  return <header id="home" className="hero" style={{ '--theme-color': themeColor }}><p className="eyebrow">React Student Portfolio</p><h1>Hello, I&apos;m {name}</h1><p>I am learning to build simple, reusable, and user-friendly web interfaces with React.</p></header>
}

export default Header
