import UserProfile from "./UserProfile";

export default function Dashboard() {
  return (
    <div className="card">
      <h3>👤 User Dashboard</h3>

      <UserProfile username="Alex" age={25} isAdmin={true} />
      <UserProfile username="John" age={22} />
      <UserProfile username="Sara" age={28} />
    </div>
  );
}