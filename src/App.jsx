import './App.css'

function App() {
  const handleDownload = () => {
    // Direct download link
    window.location.href = 'https://www.dropbox.com/scl/fi/0ugk6nas00d48rqvd4ky3/imodule-Setup-1.0.23.exe?rlkey=vpwwxfvzw5h8ibsknyonaj9wb&st=l83off71&dl=1'
  }

  return (
    <div className="container">
      <nav className="navbar">
        <div className="logo">▲ YourBrand</div>
        <div className="nav-links">
          <a href="#products">Products</a>
          <a href="#resources">Resources</a>
          <a href="#solutions">Solutions</a>
          <a href="#pricing">Pricing</a>
        </div>
      </nav>

      <main className="hero">
        <h1 className="title">Build and deploy on the AI Cloud.</h1>
        <p className="subtitle">
          We provide the developer tools and cloud infrastructure
          <br />
          to build, scale, and secure a faster, more personalized web.
        </p>
        
        <div className="button-group">
          <button className="btn btn-primary" onClick={handleDownload}>
            ▲ Download Now
          </button>
          <button className="btn btn-secondary">
            Get a Demo
          </button>
        </div>

        <div className="gradient-shape"></div>
      </main>
    </div>
  )
}

export default App
