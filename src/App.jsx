import { Routes, Route } from "react-router-dom";
import DashboardPage from "./pages/DashboardPage.jsx";
import UserDetailsPage from "./pages/UserDetailsPage.jsx";
import Header from "./components/Header.jsx";

function App() {
  return (
        <div className="min-h-screen bg-gray-900 text-gray-100">
      <Header />
      <main className="container mx-auto p-4">
        <Routes>
          <Route path="/" element={<DashboardPage />} />
          <Route path="/users/:id" element={<UserDetailsPage />} />
        </Routes>
      </main>
    </div>
  );
}

export default App;
