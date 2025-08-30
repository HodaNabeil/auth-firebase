import { sendPasswordResetEmail } from "firebase/auth";

const handleReset = async () => {
  try {
    await sendPasswordResetEmail(auth, "test@example.com");
    console.log("Password reset email sent!");
  } catch (error) {
    console.error("Error sending reset email:", error.message);
  }
};
