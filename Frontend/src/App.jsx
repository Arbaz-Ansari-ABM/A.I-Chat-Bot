import { createBrowserRouter, RouterProvider } from "react-router-dom";
import ChatSection from "./components/ChatSection";
import Login from "./components/Login"; 
import Signup from "./components/Signup";
import ProtectedRoute from "./ProtectedRoute/ProtectedRoute";
import Footer from "./components/Footer";

function App() {
  const router = createBrowserRouter([
    {
      path: "/",
      element: (
        <div className="min-h-screen bg-gradient-to-br from-black via-purple-900 to-blue-900 flex flex-col">
          <ProtectedRoute>
            <ChatSection />
          </ProtectedRoute>
          <Footer />
        </div>
      ),
      errorElement: <h1>404 - Page Not Found</h1>,
    },
    {
      path: "/login",
      element: (
        <div className="min-h-screen bg-gradient-to-br from-black via-purple-900 to-blue-900 flex flex-col">
          <div className="flex-1 flex items-center justify-center">
            <Login />
          </div>
          <Footer />
        </div>
      ),
    },
    {
      path: "/signup",
      element: (
        <div className="min-h-screen bg-gradient-to-br from-black via-purple-900 to-blue-900 flex flex-col">
          <div className="flex-1 flex items-center justify-center">
            <Signup />
          </div>
          <Footer />
        </div>
      ),
    },
  ]);

  return <RouterProvider router={router} />;
}

export default App;
