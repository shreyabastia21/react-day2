export default function UserProfile({ username, age, isAdmin = false }) {
  return (
    <div>
      <h4>{username}</h4>
      <p>Age: {age}</p>
      <p className={isAdmin ? "admin" : "user"}>
        {isAdmin ? "Admin" : "User"}
      </p>
    </div>
  );
}