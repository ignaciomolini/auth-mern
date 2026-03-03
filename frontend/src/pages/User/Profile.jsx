import { useState, useEffect } from "react";
import { useSelector } from "react-redux";
import { useProfileMutation } from "../../redux/api/usersApiSlice";
import { toast } from "react-toastify";
import { useDispatch } from "react-redux";
import { setCredentials } from "../../redux/features/auth/authSlice";
import { useNavigate, Link } from "react-router-dom";
import Loader from "../../components/Loader";

const Profile = () => {
  const [username, setUsername] = useState("");
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [confirmPassword, setConfirmPassword] = useState("");

  const { userInfo } = useSelector((state) => state.auth);

  const [updateProfile, { isLoading: loadingUpdateProfile }] =
    useProfileMutation();

  useEffect(() => {
    if (userInfo) {
      setUsername(userInfo.username);
      setEmail(userInfo.email);
    }
  }, [userInfo.username, userInfo.email]);

  const dispatch = useDispatch();
  const navigate = useNavigate();

  const handleSubmit = async (e) => {
    e.preventDefault();
    if (password !== confirmPassword) {
      toast.error("Passwords do not match");
      return;
    }
    try {
      const res = await updateProfile({
        _id: userInfo._id,
        username,
        email,
        password,
      }).unwrap();
      dispatch(setCredentials({ ...res }));
      toast.success("Profile updated successfully");
    } catch (error) {
      toast.error(error?.data?.message || error.message);
    }
  };

  return (
    <div className="container mx-auto">
      <div className="flex justify-center align-center md:flex md:space-x-4 text-white">
        <div className="md:w-1/3">
          <h2 className="text-2xl font-semibold">Update Profile</h2>
          <form onSubmit={handleSubmit}>
            <div className="my-[1rem]">
              <label htmlFor="name" className="block">
                Name
              </label>
              <input
                type="text"
                id="name"
                value={username}
                onChange={(e) => setUsername(e.target.value)}
                className="mt-1 p-2 border rounded w-full"
              />
            </div>
            <div className="my-[1rem]">
              <label htmlFor="email" className="block">
                Email
              </label>
              <input
                type="email"
                id="email"
                value={email}
                onChange={(e) => setEmail(e.target.value)}
                className="mt-1 p-2 border rounded w-full"
              />
            </div>
            <div className="my-[1rem]">
              <label htmlFor="password" className="block">
                Password
              </label>
              <input
                type="password"
                id="password"
                value={password}
                onChange={(e) => setPassword(e.target.value)}
                className="mt-1 p-2 border rounded w-full"
              />
            </div>
            <div className="my-[1rem]">
              <label htmlFor="confirmPassword" className="block">
                Confirm Password
              </label>
              <input
                type="password"
                id="confirmPassword"
                value={confirmPassword}
                onChange={(e) => setConfirmPassword(e.target.value)}
                className="mt-1 p-2 border rounded w-full"
              />
            </div>
            <div className="flex justify-between">
              <button
                type="submit"
                disabled={loadingUpdateProfile}
                className="bg-pink-500 text-white px-4 py-2 rounded cursor-pointe hover:bg-pink-600"
              >
                {loadingUpdateProfile ? "Updating..." : "Update"}
              </button>
              <Link
                to="/user-orders"
                className="bg-pink-600 text-white px-4 py-2 rounded cursor-pointe hover:bg-pink-700"
              >
                My Orders
              </Link>
            </div>
          </form>
        </div>
        {loadingUpdateProfile && <Loader />}
      </div>
    </div>
  );
};

export default Profile;
