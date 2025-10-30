import { useEffect, useState } from "react";

export default function Asdcomponnent() {
  const [tangvagiam, setTangVaGiam] = useState(0);
  const [stop, setStop] = useState(null);
  const [isRunning, setIsRunning] = useState(false);
  const handleTang = () => {
    setTangVaGiam(tangvagiam + 1);
  };

  const handleAutoUp = () => {
    const autoCount = setInterval(() => {
      setTangVaGiam((prev) => prev + 1);
      console.log("alo");
    }, 1000);
    setStop(autoCount);
  };
  const handleAutoDown = () => {
    const autoCount = setInterval(() => {
      setTangVaGiam((prev) => prev - 1);
    }, 1000);
    setStop(autoCount);
  };
  const handleStopCount = () => {
    setIsRunning((prev) => !prev);
    if (isRunning) {
      handleAutoUp();
    } else {
      clearInterval(stop);
      setStop(null);
    }
  };

  return (
    <div>
      <h1>Ấn nút để tăng giảm Số</h1>
      <p>{tangvagiam}</p>
      <button onClick={handleTang}>+</button>
      <button onClick={() => setTangVaGiam((prev) => prev - 1)}>-</button>
      <button onClick={() => setTangVaGiam(0)}>Reset</button>
      <button onClick={handleAutoUp}>Tự động tăng</button>
      <button onClick={handleAutoDown}>Tự động giảm</button>
      <button onClick={handleStopCount}>
        {isRunning ? "Continue" : "Stop"}
      </button>
    </div>
  );
}
