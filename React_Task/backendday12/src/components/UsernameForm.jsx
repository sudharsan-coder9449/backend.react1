import { useState } from "react";

function UsernameForm() {
  const [username, setUsername] = useState("");
  const [submittedName, setSubmittedName] = useState("");

  const handleSubmit = (e) => {
    e.preventDefault();
    setSubmittedName(username);
  };

  return (
    <div className="form-container">
      <h2>Username Form</h2>

      <form onSubmit={handleSubmit}>
        <input
          placeholder="Enter username"
          value={username}
          onChange={(e) => setUsername(e.target.value)}
        />
        <button>Submit</button>
      </form>

      {submittedName && (
        <p className="success">Hello {submittedName}</p>
      )}
    </div>
  );
}

export default UsernameForm;
