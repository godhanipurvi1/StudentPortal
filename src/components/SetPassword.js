export default function SetPassword({ setPage }) {
  return (
    <div className="card">
      <div className="left">
        <h2>Set new password</h2>
        <input placeholder="New Password" />
        <input placeholder="Confirm Password" />
        <button onClick={() => setPage("login")}>Save Password</button>
      </div>

      <div className="right">
        <img src="https://cdn-icons-png.flaticon.com/512/3064/3064197.png" />
      </div>
    </div>
  );
}
