// AuthPage.js

"use client";
import React, { useState, useEffect } from "react";
import {
  createUserWithEmailAndPassword,
  signInWithEmailAndPassword,
  onAuthStateChanged,
  signOut,
} from "firebase/auth";
import { auth } from "../firebase";

function AuthPage() {
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [user, setUser] = useState(null);
  const [isRegister, setIsRegister] = useState(false);

  // متابعة حالة المستخدم (لو مسجل دخول ولا لأ)
  useEffect(() => {
    const unsubscribe = onAuthStateChanged(auth, (currentUser) => {
      setUser(currentUser);
    });
    return () => unsubscribe();
  }, []);

  // تسجيل مستخدم جديد
  const handleRegister = async (e) => {
    e.preventDefault();
    try {
      await createUserWithEmailAndPassword(auth, email, password);
      alert("تم إنشاء الحساب بنجاح ✅");
    } catch (error) {
      alert("خطأ في التسجيل: " + error.message);
    }
  };

  // تسجيل دخول
  const handleLogin = async (e) => {
    e.preventDefault();
    try {
      await signInWithEmailAndPassword(auth, email, password);
      alert("تم تسجيل الدخول ✅");
    } catch (error) {
      alert("خطأ في تسجيل الدخول: " + error.message);
    }
  };

  // تسجيل خروج
  const handleLogout = async () => {
    await signOut(auth);
  };

  return (
    <div style={{ maxWidth: "400px", margin: "auto" }}>
      {user ? (
        <div>
          <h2>مرحبًا {user.email}</h2>
          <button onClick={handleLogout}>تسجيل خروج</button>
        </div>
      ) : (
        <div>
          <h2>{isRegister ? "إنشاء حساب جديد" : "تسجيل دخول"}</h2>
          <form onSubmit={isRegister ? handleRegister : handleLogin}>
            <input
              type="email"
              placeholder="البريد الإلكتروني"
              value={email}
              onChange={(e) => setEmail(e.target.value)}
              required
            />
            <br />
            <input
              type="password"
              placeholder="كلمة المرور"
              value={password}
              onChange={(e) => setPassword(e.target.value)}
              required
            />
            <br />
            <button type="submit">{isRegister ? "تسجيل" : "دخول"}</button>
          </form>
          <p>
            {isRegister ? "لديك حساب بالفعل؟ " : "ليس لديك حساب؟ "}
            <button onClick={() => setIsRegister(!isRegister)}>
              {isRegister ? "سجّل دخول" : "إنشاء حساب"}
            </button>
          </p>
        </div>
      )}
    </div>
  );
}

export default AuthPage;
export { AuthPage };
