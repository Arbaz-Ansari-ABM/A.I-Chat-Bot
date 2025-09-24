import { Bot, Github, Linkedin, Mail, LogOut, LogIn } from "lucide-react";
import { useNavigate } from "react-router-dom";

export default function Footer() {
  const navigate = useNavigate();
  const isAuthenticated = localStorage.getItem("authToken");

  const handleLogout = () => {
    localStorage.removeItem("authToken");
    localStorage.removeItem("user");
    localStorage.removeItem("userId");
    navigate("/login");
  };

  const handleLogin = () => {
    navigate("/login");
  };
  return (
    <footer className="bg-gradient-to-r from-black via-purple-900 to-blue-900 border-t border-purple-500/20 shadow-2xl">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-6">
        <div className="flex flex-col md:flex-row justify-between items-center space-y-4 md:space-y-0">
          {/* Brand Section */}
          <div className="flex items-center space-x-3">
            <div className="w-10 h-10 bg-gradient-to-r from-purple-500 to-blue-500 rounded-full flex items-center justify-center shadow-lg">
              <Bot className="w-6 h-6 text-white" />
            </div>
            <div>
              <h3 className="text-lg font-bold bg-gradient-to-r from-purple-400 to-blue-400 bg-clip-text text-transparent">
                Arbaz Ahmad Ansari
              </h3>
              <p className="text-sm text-purple-300">MERN Stack Developer</p>
            </div>
          </div>

          {/* Social Links */}
          <div className="flex items-center space-x-4">
            <a
              href="https://github.com/arbazahmadansari"
              target="_blank"
              rel="noopener noreferrer"
              className="p-2 bg-purple-600/20 hover:bg-purple-600/30 rounded-lg transition-all duration-300 text-purple-300 hover:text-white"
              title="GitHub"
            >
              <Github className="w-5 h-5" />
            </a>
            <a
              href="https://linkedin.com/in/arbazahmadansari"
              target="_blank"
              rel="noopener noreferrer"
              className="p-2 bg-purple-600/20 hover:bg-purple-600/30 rounded-lg transition-all duration-300 text-purple-300 hover:text-white"
              title="LinkedIn"
            >
              <Linkedin className="w-5 h-5" />
            </a>
            <a
              href="mailto:arbazahmadansari@gmail.com"
              className="p-2 bg-purple-600/20 hover:bg-purple-600/30 rounded-lg transition-all duration-300 text-purple-300 hover:text-white"
              title="Email"
            >
              <Mail className="w-5 h-5" />
            </a>
            
            {/* Auth Button */}
            {isAuthenticated ? (
              <button
                onClick={handleLogout}
                className="p-2 bg-red-500/20 hover:bg-red-500/30 rounded-lg transition-all duration-300 text-red-400 hover:text-red-300"
                title="Logout"
              >
                <LogOut className="w-5 h-5" />
              </button>
            ) : (
              <button
                onClick={handleLogin}
                className="p-2 bg-purple-600/20 hover:bg-purple-600/30 rounded-lg transition-all duration-300 text-purple-300 hover:text-white"
                title="Login"
              >
                <LogIn className="w-5 h-5" />
              </button>
            )}
          </div>

          {/* Copyright */}
          <div className="text-center md:text-right">
            <p className="text-sm text-purple-300/80">
              © 2024 Arbaz Ahmad Ansari
            </p>
            <p className="text-xs text-purple-400/60 mt-1">
              Built with React, Node.js & MongoDB
            </p>
          </div>
        </div>
      </div>
    </footer>
  );
}
