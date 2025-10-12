import "./App.css";
import { Nav } from "./components/nav/Nav";
import { EmployeeList } from "./components/employee-list/EmployeeList";
import { Footer } from "./components/footer/footer";
import Header from "./components/header/Header";
import { BrowserRouter, Routes, Route, Link } from "react-router-dom";
import Organization from "./components/organization/Organization";
import { useEntryForm } from "./hooks/useEntryForm";

function App() {
  return (
    <>
    <BrowserRouter>
      <Nav />
      
      <nav>
       
      </nav>
      <Header />
      
      <Routes>
        <Route path="/" element={<EmployeeList />} />
        <Route path="/employees" element={<EmployeeList />} />
        <Route path="/organization" element={<Organization />} />

      
      </Routes>
      <EmployeeList />
      <Footer />

    </BrowserRouter>
    </>
  );
}

export default App;
