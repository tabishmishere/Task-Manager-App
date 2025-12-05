import DashboardCards from "../components/DashboardCards";
import StatusPieChart from "../components/StatusPieChart";
import PriorityBarChart from "../components/PriorityBarChart";
import RecentTasksTable from "../components/RecentTasksTable";

const Dashboard = () => {
  return (
    <div className="px-4 md:px-6 lg:px-8 w-full">
      
      {/* Page Header */}
      <div className="mb-8">
        <h1 className="text-4xl font-bold text-gray-900 tracking-tight">
          Dashboard
        </h1>
        <p className="text-gray-800 mt-1 ">
          Overview of your tasks, progress, and productivity.
        </p>
      </div>

      {/* Cards */}
      <div className="mb-10">
        <DashboardCards />
      </div>

      {/* Charts Section */}
      <div className="grid grid-cols-1 md:grid-cols-2 gap-6 mb-10">
        <div className="bg-white dark:bg-gray-300 rounded-xl shadow-md border border-gray-200 dark:border-gray-800 p-6">
          <h2 className="text-lg font-semibold mb-4">Task Status Overview</h2>
          <StatusPieChart />
        </div>

        <div className="bg-white dark:bg-gray-300 rounded-xl shadow-md border border-gray-200 dark:border-gray-800 p-6">
          <h2 className="text-lg font-semibold mb-4">Tasks by Priority</h2>
          <PriorityBarChart />
        </div>
      </div>

      {/* Recent Tasks */}
      <div className="rounded-xl shadow-md border-gray-600 p-6 mb-12">
        <h2 className="text-lg font-semibold mb-4">Recent Tasks</h2>
        <RecentTasksTable />
      </div>

    </div>
  );
};

export default Dashboard;
