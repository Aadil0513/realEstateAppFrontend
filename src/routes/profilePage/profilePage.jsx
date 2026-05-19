import { useNavigate, useLocation, Link } from "react-router-dom";
import apiRequest from "../../lib/apiRequest";
import "./profilePage.scss";
import Chat from "../../components/chat/Chat";
import { useContext } from "react";
import { AuthContext } from "../../context/AuthContext";
import Card from "../../components/card/Card";

function ProfilePage() {
  const navigate = useNavigate();
  const location = useLocation();
  
  // Navbar wali default image ke sath sync kiya (.png)
  const avatarImg = "/noavatar.png"; 
  const { currentUser, updateUser } = useContext(AuthContext);

  const openChatId = location.state?.openChatId;

  const handleLogout = async () => {
    try {
      await apiRequest.post("/auth/logout");
      updateUser(null); 
      localStorage.removeItem("user"); 
      navigate("/");
    } catch (error) {
      console.log(error);
    }
  };

  return (
    <div className="profilePage">
      <div className="details">
        <div className="wrapper">
          <div className="title">
            <h1>User Information</h1>
            <button onClick={() => navigate("/profileUpdate")}>
              Update Profile
            </button>
          </div>
          
          <div className="info">
            <span>
              {/* Fallback chain avatar image ke liye safe ki */}
              <img src={currentUser?.userInfo?.avatar || currentUser?.avatar || avatarImg} alt="User Avatar" />
            </span>
            <span>
              {/* FIX: Agar userInfo update ke baad gayab ho jaye toh direct username uthaye ga */}
              Username: <b>{currentUser?.userInfo?.username || currentUser?.username || "Guest"}</b>
            </span>
            <span>
              {/* FIX: Same email logic handle kiya */}
              E-mail: <b>{currentUser?.userInfo?.email || currentUser?.email || "No email"}</b>
            </span>
            <button className="logout" onClick={handleLogout}>
              Logout
            </button>
          </div>

          <div className="title">
            <h1>My List</h1>
            <Link to="/add">
              <button>Create New Post</button>
            </Link>
          </div>
          
          <div className="list">
            {currentUser?.userPosts?.map((post) => (
              <Card key={post.id} item={post} />
            )) || <p>No posts yet</p>}
          </div>

          <div className="title">
            <h1>Saved List</h1>
          </div>
          <div className="list">
            {currentUser?.savedPosts?.map((post) => (
              <Card key={post.id} item={post} />
            )) || <p>No saved posts</p>}
          </div>
        </div>
      </div>

      <div className="chatContainer">
        <div className="wrapper">
          <Chat defaultOpenChatId={openChatId} />
        </div>
      </div>
    </div>
  );
}

export default ProfilePage;