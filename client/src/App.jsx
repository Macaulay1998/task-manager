import "./App.css";
import { BrowserRouter, Routes, Route } from "react-router-dom";
// import coverPage from "./pages/coverPage";
import MyTask from "./pages/MyTask";
import NewTask from "./pages/NewTask";
import EditTask from "./pages/EditTask";
import Coverr from "./pages/Coverr";
import NavBar from "./components/NavBar";
function App() {
  return (
    <>
      <BrowserRouter>
        <NavBar />
        <Routes>
          <Route path="/" element={<Coverr />} />
          <Route path="/task" element={<MyTask />} />
          <Route path="/new" element={<NewTask />} />
          <Route path="/edit" element={<EditTask />} />
        </Routes>
      </BrowserRouter>
    </>
  );
}

export default App;
