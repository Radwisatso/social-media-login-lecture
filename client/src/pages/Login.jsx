import { GoogleLogin } from "@react-oauth/google";
import { useNavigate } from "react-router";

export default function Login() {
  let navigate = useNavigate();

  async function handleGoogleLoginResponse(res) {
    try {
      const response = await fetch("http://localhost:3000/auth/google", {
        method: "POST",
        headers: {
          "Content-Type": "application/json",
          token: res.credential,
        },
      });
      const data = await response.json(); // accessToken from server
      localStorage.setItem("accessToken", data.accessToken);
      navigate("/");
    } catch (error) {
      console.log(error);
    }
  }
  return (
    <>
      <main>
        <h1>Login Page</h1>
        <GoogleLogin
          onSuccess={handleGoogleLoginResponse}
          onError={(error) => {
            console.log("Login Failed", error);
          }}
        />
      </main>
    </>
  );
}
