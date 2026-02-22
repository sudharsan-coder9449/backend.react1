import "./ProfileCard.css";
import avatar from "../assets/avatar.jpeg";

function ProfileCardFn() {
  return (
    <div className="profile-card">
      <img src={avatar} alt="Profile" className="avatar" />
      <h2>Sudharsan</h2>
      <p>Frontend Web Developer</p>
      <p>HTML | CSS | JavaScript | React</p>
    </div>
  );
}

export default ProfileCardFn;
