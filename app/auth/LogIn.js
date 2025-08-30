import { signInWithEmailAndPassword } from "firebase/auth";
import { auth } from "./firebase";
const handleLogin = async () => {
  try {
    const userCredential = await signInWithEmailAndPassword(
      auth,
      "test@example.com",
      "password123"
    );
    console.log("Logged in:", userCredential.user);
  } catch (error) {
    console.error("Login error:", error.message);
  }
};
