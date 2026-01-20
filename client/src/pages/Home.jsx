import { useNavigate } from "react-router";
export default function Home() {
  const navigate = useNavigate();

  function handleLogout() {
    localStorage.removeItem("accessToken");
    navigate("/login")
  }
  return (
    <>
      <main>
        <h1>Home Page</h1>
        <button onClick={handleLogout}>Logout</button>
      </main>
    </>
  );
}
