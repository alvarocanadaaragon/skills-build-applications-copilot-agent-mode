import { BrowserRouter, Routes, Route, Link } from "react-router-dom";
import "bootstrap/dist/css/bootstrap.min.css";
import "./App.css";

function Home() {
  return (
    <div className="text-center">
      <h1 className="display-5">OctoFit Tracker</h1>
      <p className="lead">React 19 + Vite frontend initialized for a modern multi-tier tracker.</p>
    </div>
  );
}

export default function App() {
  return (
    <BrowserRouter>
      <div className="container py-5">
        <nav className="navbar navbar-expand-lg navbar-light bg-light rounded-bottom shadow-sm mb-4">
          <div className="container-fluid">
            <Link className="navbar-brand" to="/">
              OctoFit Tracker
            </Link>
          </div>
        </nav>

        <Routes>
          <Route path="/" element={<Home />} />
        </Routes>
      </div>
    </BrowserRouter>
  );
}
