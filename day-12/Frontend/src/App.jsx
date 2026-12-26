
import { useCallback, useState } from "react";
import Webcam from "./components/Webcam";
import Dashboard from "./components/Dashboard";

export default function App() {
  const [expression, setExpression] = useState(null);

  const handleExpression = useCallback((data) => {
    setExpression(data);
  }, []);

  return (
    <div>

      <Webcam onExpression={handleExpression} />

      <Dashboard data={expression} />
    </div>
  );
}
