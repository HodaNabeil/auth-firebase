import { createUserWithEmailAndPassword } from "firebase/auth";

import { auth } from "./firebase";
const handleSignUp = async () => {
  try {
    const userCredential = await createUserWithEmailAndPassword(
      auth,
      "test@example.com",
      "password123"
    );
    console.log("User registered:", userCredential.user);
  } catch (error) {
    console.error("Error signing up:", error.message);
  }
};
