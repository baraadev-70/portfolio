import "./App.css";

function App() {
  return (
    <div className="container">

      <header className="hero">

  <img
    src="https://api.dicebear.com/7.x/adventurer/svg?seed=baraa"
    alt="profile"
    className="avatar"
  />

  <h1>Hi, I'm Bara'a 👋</h1>
  <p>Frontend Developer | React | Node.js</p>

  <div className="buttons">
    <a href="https://github.com/your-username" target="_blank">GitHub</a>
    <a href="https://linkedin.com" target="_blank">LinkedIn</a>
  </div>

</header>

      <section>
        <h2>About Me</h2>
        <p>
          I am a passionate frontend developer who builds modern and responsive
          web applications using React and Node.js. I enjoy turning ideas into
          real products.
        </p>
      </section>

      <section>

    
  <h2>Projects</h2>

  <div className="card">
    <h3>🛒 Supermarket App</h3>
    <p>Full-stack MERN app for managing products, users, and orders.</p>
    <a href="https://github.com/your-username" target="_blank">
      View Code
    </a>
  </div>

  <div className="card">
    <h3>💼 Portfolio Website</h3>
    <p>Responsive personal portfolio built with React + Vite.</p>
    <a href="https://github.com/your-username" target="_blank">
      View Code
    </a>
  </div>

</section>

      <section>
        <h2>Contact</h2>
        <p>Email: raashe154@gmail.com</p>
      </section>

    </div>
  );
}

export default App;