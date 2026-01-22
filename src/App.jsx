import './App.css'

function App() {
  const handleDownload = () => {
    // Add your download logic here
    console.log('Download started...')
    // Example: window.location.href = 'your-download-link'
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
