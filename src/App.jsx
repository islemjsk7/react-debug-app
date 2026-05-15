import { useState } from "react";
import UserCard from "./components/UserCard";

function App() {
  const [user] = useState({
    name: "Islam",
    age: 22,
  });

  return (
    <div>
      <h1>React Debug App</h1>

      <UserCard user={user} />
    </div>
  );
}

export default App;