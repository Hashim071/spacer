// src/app/admin/dashboard/page.js
export default function DashboardPage() {
  return (
    <div>
      <h1 className="text-3xl font-bold text-gray-800">
        Welcome to the Admin Dashboard!
      </h1>
      <p className="mt-2 text-gray-600">
        Here you can manage your products, orders, and users.
      </p>

      {/* Example Stats Cards */}
      <div className="grid grid-cols-1 md:grid-cols-3 gap-6 mt-8">
        <div className="p-6 bg-white rounded-lg shadow-md">
          <h3 className="text-lg font-semibold text-[#36478F]">Total Orders</h3>
          <p className="text-2xl font-bold mt-2">1,250</p>
        </div>
        <div className="p-6 bg-white rounded-lg shadow-md">
          <h3 className="text-lg font-semibold text-[#36478F]">New Users</h3>
          <p className="text-2xl font-bold mt-2">85</p>
        </div>
        <div className="p-6 bg-white rounded-lg shadow-md">
          <h3 className="text-lg font-semibold text-[#36478F]">Revenue</h3>
          <p className="text-2xl font-bold mt-2">$24,300</p>
        </div>
      </div>
    </div>
  );
}
