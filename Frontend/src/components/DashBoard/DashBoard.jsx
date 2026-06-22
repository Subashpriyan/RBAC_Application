import Navbar from "../Navbar/Navbar";

const Dashboard = () => {
  return (
    <>
      <Navbar />

      <div className="p-10">
        <h1 className="text-3xl font-bold">
          User Dashboard
        </h1>

        <p className="mt-4">
          Welcome User
        </p>
      </div>
    </>
  );
};

export default Dashboard;