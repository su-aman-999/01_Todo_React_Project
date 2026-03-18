import { useState, useEffect } from "react";
export default function () {
  const [timeDate, setTimeDate] = useState("");

  //for manage time and date
  useEffect(() => {
    const timer = setInterval(() => {
      let now = new Date();
      setTimeDate(`${now.toLocaleDateString()} - ${now.toLocaleTimeString()}`);
    }, 1000);

    return () => clearInterval(timer);
  }, []);

  return (
    <div className="todo-time">
      <h3>{timeDate}</h3>
    </div>
  );
}
