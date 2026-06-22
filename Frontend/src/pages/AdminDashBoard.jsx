import Navbar from "../components/Navbar/Navbar";

const AdminDashboard = () => {
  return (
    <>
      <Navbar />

      <div className="p-8 bg-slate-100 min-h-screen">
        <h1 className="text-3xl font-bold mb-8">
          Admin Dashboard
        </h1>

        <div className="grid md:grid-cols-3 gap-6">
          <div className="bg-white p-6 rounded-lg shadow">
            <h2 className="text-xl font-semibold">
              Total Users
            </h2>

            <p className="text-4xl mt-4 font-bold text-indigo-600">
              50
            </p>
          </div>

          <div className="bg-white p-6 rounded-lg shadow">
            <h2 className="text-xl font-semibold">
              Admins
            </h2>

            <p className="text-4xl mt-4 font-bold text-green-600">
              5
            </p>
          </div>

          <div className="bg-white p-6 rounded-lg shadow">
            <h2 className="text-xl font-semibold">
              Users
            </h2>

            <p className="text-4xl mt-4 font-bold text-blue-600">
              45
            </p>
          </div>
        </div>
      </div>
    </>
  );
};

export default AdminDashboard;