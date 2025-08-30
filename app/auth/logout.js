import { signOut } from "firebase/auth";

const handleLogout = async () => {
  try {
    await signOut(auth);
    console.log("Logged out");
  } catch (error) {
    console.error("Logout error:", error.message);
  }
};

export default handleLogout;
