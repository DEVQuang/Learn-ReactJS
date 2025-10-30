import { useState } from "react";

const gifts = [
  {
    id: 1,
    name: "Laptop Lenovo",
    price: 1800000,
  },
  {
    id: 2,
    name: "Samsung Galaxy A35",
    price: 9500000,
  },
  {
    id: 3,
    name: "Tivi LG 43 inch",
    price: 7200000,
  },
  {
    id: 4,
    name: "iPhone 14 Pro",
    price: 27000000,
  },
];
export default function RandomGift() {
  const [alertMsg, setAlertMsg] = useState("");
  const [gift, setGift] = useState();
  const randomGift = () => {
    const index = Math.floor(Math.random() * gifts.length);
    setGift(gifts[index]);
  };
  // checkbox dùng cho Checkbox Button
  const [checkedbox, setCheckbox] = useState([]);
  const [showSeclected, setshowSeclected] = useState([]);
  const [showTotal, setShowTotal] = useState();
  const handleCheckBox = (id) => {
    setCheckbox((prev) => {
      const isCheckedBox = prev.includes(id);

      if (isCheckedBox) {
        //Uncheck
        return prev.filter((item) => item !== id);
      }
      if (prev.length >= 2) {
        alert("Bạn chỉ chọn được tối đa 2 phần thưởng");
        return prev;
      } else {
        return [...prev, id];
      }
    });
  };
  const handleTotal = () => {
    if (checkedbox.length < 2) {
      setAlertMsg("⚠️ Vui lòng chọn 2 phần thưởng trước khi tiếp tục!");
      return;
    }
    const selected = gifts.filter((gift) => checkedbox.includes(gift.id));
    const total = selected.reduce((sum, gift) => sum + gift.price, 0);
    setshowSeclected(selected);
    setShowTotal(total);
    console.log(selected);
  };
  // checked dùng cho Radion Button
  const [checked, setChecked] = useState(null);

  const [selectedGift, setselectedGift] = useState();
  const handleSelect = () => {
    if (!checked) {
      setAlertMsg("⚠️ Vui lòng chọn phần thưởng trước khi nhấn nút!");
      return;
    }
    const temp = gifts.find((t) => t.id === checked);
    setselectedGift(temp);
  };

  return (
    <div>
      {/* Bảng thông báo khi không chọn */}
      {alertMsg && (
        <div
          style={{
            position: "fixed",
            top: 0,
            left: 0,
            width: "100vw",
            height: "100vh",
            backgroundColor: "rgba(0, 0, 0, 0.6)", // nền mờ
            display: "flex",
            justifyContent: "center",
            alignItems: "center",
            zIndex: 9999, // nổi lên trên tất cả
          }}
        >
          <div
            style={{
              backgroundColor: "white",
              padding: "24px 32px",
              borderRadius: "12px",
              textAlign: "center",
              boxShadow: "0 4px 20px rgba(0,0,0,0.3)",
              maxWidth: "320px",
              animation: "fadeIn 1s ease",
            }}
          >
            <h3 style={{ marginBottom: "12px", color: "#f85274" }}>
              Thông báo
            </h3>
            <p style={{ fontSize: "16px", color: "#333" }}>{alertMsg}</p>
            <button
              onClick={() => setAlertMsg("")}
              style={{
                marginTop: "16px",
                padding: "8px 16px",
                backgroundColor: "#f85274",
                color: "white",
                border: "none",
                borderRadius: "8px",
                cursor: "pointer",
                fontWeight: "bold",
              }}
            >
              Đóng
            </button>
          </div>
        </div>
      )}

      {/* CheckBox Button */}
      <div>
        <h1>Chọn 2 phần thưởng bạn mong muốn: </h1>
        {gifts.map((gift) => (
          <div
            key={gift.id}
            style={{ display: "flex", alignItems: "center", gap: "8px" }}
          >
            <input
              type="checkbox"
              checked={checkedbox.includes(gift.id)}
              onChange={() => handleCheckBox(gift.id)}
            />
            <p style={{ margin: 0, fontSize: "15px", fontWeight: "bold" }}>
              {gift.name}
            </p>
            <p style={{ margin: 0, marginLeft: "2px", fontSize: "15px" }}>
              {gift.price}
            </p>
          </div>
        ))}
        <button
          onClick={handleTotal}
          style={{
            marginTop: "12px",
            padding: "8px 16px",
            backgroundColor: "#f85274ff",
            color: "white",
            border: "none",
            borderRadius: "6px",
            cursor: "pointer",
          }}
        >
          {" "}
          Tổng giá trị phần thưởng
        </button>
        {showSeclected.length > 0 && (
          <div style={{ marginTop: "16px", fontSize: "16px" }}>
            <h2> 🎉 Bạn đã chọn: </h2>
            <ul>
              {showSeclected.map((show) => (
                <li key={show.id}>
                  {show.name}-{show.price.toLocaleString("vi-VN")}đ
                </li>
              ))}
            </ul>
            <p>Tổng giá trị: {showTotal.toLocaleString("vi-VN")}đ</p>
          </div>
        )}
      </div>
      {/* Radio Button */}
      <div>
        <h1>Chọn 1 phần thưởng bạn mong muốn: </h1>
        {gifts.map((gift) => (
          <div
            key={gift.id}
            style={{ display: "flex", alignItems: "center", gap: "8px" }}
          >
            <input
              type="radio"
              checked={checked === gift.id}
              onChange={() => setChecked(gift.id)}
            />
            <p style={{ margin: 0, fontSize: "15px", fontWeight: "bold" }}>
              {gift.name}
            </p>
            <p style={{ margin: 0, marginLeft: "2px", fontSize: "15px" }}>
              {gift.price.toLocaleString("vi-VN")}đ
            </p>
          </div>
        ))}

        <button
          onClick={handleSelect}
          style={{
            marginTop: "12px",
            padding: "8px 16px",
            backgroundColor: "#f9a94eff",
            color: "white",
            border: "none",
            borderRadius: "6px",
            cursor: "pointer",
          }}
        >
          Chọn Thưởng
        </button>

        {selectedGift && (
          <h2 style={{ marginTop: "20px" }}>
            🎉 Bạn đã chọn: <strong>{selectedGift.name}</strong> —{" "}
            {selectedGift.price.toLocaleString("vi-VN")}đ
          </h2>
        )}
      </div>
      {/* Random Gift */}
      <div>
        {gift ? (
          <div>
            <h1>🎁 Phần thưởng của bạn:</h1>
            <p>{gift.name}</p>
            <p> {gift.price.toLocaleString("vi-VN")}đ</p>
          </div>
        ) : (
          <h1>Thử vận may quay thưởng</h1>
        )}
        <button
          onClick={randomGift}
          style={{
            marginTop: "12px",
            padding: "8px 16px",
            backgroundColor: "#3dcedfff",
            color: "white",
            border: "none",
            borderRadius: "6px",
            cursor: "pointer",
          }}
        >
          Quay Thưởng
        </button>
      </div>
    </div>
  );
}
