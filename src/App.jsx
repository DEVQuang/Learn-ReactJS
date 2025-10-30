import reactLogo from "./assets/react.svg";
import viteLogo from "/vite.svg";
import "./App.css";
import { useState } from "react";
import DemoToDoList from "./Practice/DemoToDoList";
import Asdcomponnent from "./Practice/DemoToDoList";
import PreviewAvarta from "./Practice/PreviewAvarta";
import RandomGift from "./Practice/useState/RandomGift";
import UseEffectCallBack from "./Practice/useEffect/useEffectcallback";
// const gifts = [
//   "Tivi Samsung",
//   "Laptop Lenovo",
//   "Iphone 14 ProMax"
// ]
// const drinks = [
//   {
//     id: 1,
//     name: "Laptop",
//     price: 20000000,
//   },
//   {
//     id: 2,
//     name: "Tivi ",
//     price: 35000000,
//   },
//   {
//     id: 3,
//     name: "Điện thoại",
//     price: 12000000,
//   },
// ];
function App() {
  const [showUseEffect, setShowUseEffect] = useState(false);
  const [showUseStae, setShowUseState] = useState(false);
  return (
    <div>
      <div
        style={{
          display: "flex",
          gap: "20px",
          justifyContent: "center",
          padding: "10px",
          position: "sticky", // hoặc fixed nếu muốn luôn dính đầu
          top: 0,
          backgroundColor: "white",
          zIndex: 100,
        }}
      >
        {/* Mounted && Unmounted component */}
        <div>
          <button onClick={() => setShowUseEffect(!showUseEffect)}>
            UseEffectCallBack
          </button>

          <button onClick={() => setShowUseState(!showUseStae)}>
            UseState-RandomGifts
          </button>
        </div>
      </div>
      <div style={{ marginTop: "20px", padding: "10px" }}>
        {showUseEffect && <UseEffectCallBack />}
        {showUseStae && <RandomGift />}
      </div>
    </div>
  );
}

export default App;
