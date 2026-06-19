import ProtectedRoute from "./components/ProtectedRoute";

import GroupDetails
from "./pages/GroupDetails";


import {
  BrowserRouter,
  Routes,
  Route,
} from "react-router-dom";

import {
  ToastContainer,
} from "react-toastify";


import "react-toastify/dist/ReactToastify.css";

import Register from "./pages/Register";
import Login from "./pages/Login";
import Dashboard from "./pages/Dashboard";

function App() {
 return (
  <>
    <ToastContainer
      position="top-right"
      autoClose={3000}
    />

    <BrowserRouter>

      <Routes>

        <Route
          path="/"
          element={<Register />}
        />

        <Route
          path="/login"
          element={<Login />}
        />

        <Route
          path="/dashboard"
          element={
            <ProtectedRoute>
              <Dashboard />
            </ProtectedRoute>
          }
        />

        <Route
          path="/group/:id"
          element={
            <ProtectedRoute>
              <GroupDetails />
            </ProtectedRoute>
          }
        />

      </Routes>

    </BrowserRouter>
  </>
);
}

export default App;