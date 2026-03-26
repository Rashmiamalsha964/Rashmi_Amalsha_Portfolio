import { BrowserRouter as Router, Routes, Route } from "react-router-dom";
import RashmiPortfolio from "./pages/RashmiPortfolio";

function App() {
  return (
    <Router>
      <Routes>
        <Route path="/" element={<RashmiPortfolio/>} />
       
      </Routes>
    </Router>
  );
}

export default App;