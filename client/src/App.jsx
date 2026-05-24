import "./App.css";
import { BrowserRouter, Routes, Route } from "react-router-dom";
// import coverPage from "./pages/coverPage";
import MyTask from "./pages/MyTask";
import NewTask from "./pages/NewTask";
import EditTask from "./pages/EditTask";
import Coverr from "./pages/Coverr";
import NavBar from "./components/NavBar";
import {Toaster} from "react-hot-toast";

function App() {
  // base url for api request from our backend
  const baseURL = "https://task-manager-q21m.onrender.com";
  return (
    <>
      <BrowserRouter>
      <Toaster position="top-right"/>
        <NavBar />
        <Routes>
          <Route path="/" element={<Coverr />} />
          <Route path="/task" element={<MyTask baseURL={baseURL} />} />
          <Route path="/new" element={<NewTask  baseURL={baseURL} />} />
          <Route path="/edit/:id" element={<EditTask baseURL={baseURL} />} />
        </Routes>
      </BrowserRouter>
    </>
  );
}

export default App;
//https://task-manager-q21m.onrender.com
