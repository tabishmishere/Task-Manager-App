import { BrowserRouter, Routes, Route } from "react-router-dom";
import Dashboard from "../pages/Dashboard";
import Tasks from "../pages/Tasks";
import Sidebar from "../components/Sidebar";
import ErrorBoundary from "../components/ErrorBoundary";

const AppRouter = () => {
  return (
    <BrowserRouter>
      <div className="flex">
        <Sidebar />
        <div className="ml-64 p-6 w-full">
          <Routes>
            <Route path="/" element={<Dashboard />} />
            <Route
              path="/tasks"
              element={
                <ErrorBoundary>
                  <Tasks />
                </ErrorBoundary>
              }
            />
          </Routes>
        </div>
      </div>
    </BrowserRouter>
  );
};

export default AppRouter;
