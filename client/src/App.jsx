import { BrowserRouter, Routes, Route } from "react-router-dom";
// import Home from "./pages/Home";
import CompanyDetails from "./pages/CompanyDetails";
import AddCompany from "./pages/AddCompany";
import AddReview from "./pages/AddReview";
import Navbar from "./components/Navbar";
import Home from "./pages/Home";

function App() {
  return (
    <BrowserRouter>
      <Navbar />

      <Routes>
        <Route path="/" element={<Home />} />
        <Route path="/company/:id" element={<CompanyDetails />} />
        <Route path="/add-company" element={<AddCompany />} />
        <Route path="/add-review/:id" element={<AddReview />} />
      </Routes>
    </BrowserRouter>
  );
}

export default App;
