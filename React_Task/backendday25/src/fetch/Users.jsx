import useFetchUsers from "./useFetchUsers";

const Users = () => {
  const { users, loading, error } = useFetchUsers();

  if (loading) return <h2>Loading...</h2>;
  if (error) return <h2>{error}</h2>;

  return (
    <div style={{ display: "flex", flexWrap: "wrap", gap: "16px" }}>
      {users.map((user) => (
        <div
          key={user.id}
          style={{
            border: "1px solid #ccc",
            padding: "12px",
            width: "200px",
            borderRadius: "8px",
          }}
        >
          <h3>{user.name}</h3>
          <p>{user.email}</p>
        </div>
      ))}
    </div>
  );
};

export default Users;
