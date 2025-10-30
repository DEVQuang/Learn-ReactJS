import reactLogo from "./assets/react.svg";
import viteLogo from "/vite.svg";
import "./App.css";
import { useState } from "react";
import DemoToDoList from "./Practice/DemoToDoList";
import Asdcomponnent from "./Practice/DemoToDoList";
import PreviewAvarta from "./Practice/PreviewAvarta";
import RandomGift from "./Practice/useState/RandomGift";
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
  const [show, setShow] = useState(false);
  return (
    <div>
      {/* <DemoToDoList />
      <button onClick={() => setShow(!show)}>Toggle</button>
      {show && <PreviewAvarta />} */}
      <RandomGift />
    </div>
  );
}

export default App;
