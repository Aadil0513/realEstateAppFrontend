import React, { useState, useContext } from "react";
import { AuthContext } from "../../context/AuthContext";
import apiRequest from "../../lib/apiRequest.js";
import { useNavigate } from "react-router-dom";
import CloudinaryUploadWidget from "../../components/uploadWidget/uploadWidget.jsx";

// FIX: Public folder ki image ko import nahi karte, direct path likhte hain
const avatarImg = "/noavatar.png"; 

const ProfileUpdatePage = () => {
  const { currentUser, updateUser } = useContext(AuthContext);

  const [error, setError] = useState("");
  const [avatar, setAvatar] = useState([]);

  const navigate = useNavigate();

  const handleSubmit = async (e) => {
    e.preventDefault();
    const formData = new FormData(e.target);
    const { username, email, password } = Object.fromEntries(formData);

    try {
      const userId = currentUser?.id || currentUser?.userInfo?.id;
      
      const res = await apiRequest.put(`/users/${userId}`, {
        username,
        email,
        password,
        avatar: avatar[0],
      });

      updateUser(res.data);
      navigate("/profile");
    } catch (err) {
      console.log(err);
      setError(err.response?.data?.message || "Kuch ghalat hua!");
    }
  };

  return (
    <div className="profileUpdatePage">
      <div className="formContainer">
        <form onSubmit={handleSubmit}>
          <h1>Update Profile</h1>
          <div className="item">
            <label>Username</label>
            <input
              name="username"
              type="text"
              defaultValue={currentUser?.username || currentUser?.userInfo?.username}
            />
          </div>
          <div className="item">
            <label>Email</label>
            <input
              name="email"
              type="email"
              defaultValue={currentUser?.email || currentUser?.userInfo?.email}
            />
          </div>
          <div className="item">
            <label>Password</label>
            <input name="password" type="password" />
          </div>
          <button>Update</button>
          {error && <span style={{color: "red"}}>{error}</span>}
        </form>
      </div>
      <div className="sideContainer">
        <img 
          src={avatar[0] || currentUser?.avatar || currentUser?.userInfo?.avatar || avatarImg} 
          alt="" 
          className="avatar" 
        />
        <CloudinaryUploadWidget
          uwConfig={{
            cloudName: "aapka_cloud_name", // Yahan apna real cloud name likhein
            uploadPreset: "estate",
            multiple: false,
            maxImageFileSize: 2000000,
            folder: "avatars",
          }}
          setPublicId={setAvatar}
        />
      </div>
    </div>
  );
};

export default ProfileUpdatePage;