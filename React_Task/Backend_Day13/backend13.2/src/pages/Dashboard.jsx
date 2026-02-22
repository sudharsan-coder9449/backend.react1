function Dashboard() {
  return (
    <div>
      {/* Page Title */}
      <h1 className="text-3xl font-bold text-gray-800">
        Dashboard
      </h1>

      <p className="text-gray-600 mt-2">
        Welcome back! Here's your overview
      </p>

      { Cards }
      <div className="grid grid-cols-1 md:grid-cols-3 gap-4 mt-6">
        <div className="bg-white p-4 rounded shadow">
          <h3 className="text-sm text-gray-500">Total Users</h3>
          <p className="text-2xl font-bold">120</p>
        </div>

        <div className="bg-white p-4 rounded shadow">
          <h3 className="text-sm text-gray-500">Orders</h3>
          <p className="text-2xl font-bold">45</p>
        </div>

        <div className="bg-white p-4 rounded shadow">
          <h3 className="text-sm text-gray-500">Revenue</h3>
          <p className="text-2xl font-bold">₹25,000</p>
        </div>
      </div>
    </div>
  );
}

export default Dashboard;
