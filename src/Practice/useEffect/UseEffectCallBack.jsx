import { useEffect, useState } from "react";

export default function UseEffectCallBack() {
  const [title, setTitle] = useState();
  const [posts, setPosts] = useState([]);
  const postAPI = () => {
    fetch("https://jsonplaceholder.typicode.com/posts")
      .then((res) => res.json())
      .then((posts) => {
        setPosts(posts);
      });
  };

  //1.Update Dom - title
  useEffect(() => {
    document.title = title;
  });
  //2.Call API

  return (
    <div style={{ backgroundColor: "#e3d687", padding: "20px", color: "#333" }}>
      {/* input Title */}
      <input
        value={title}
        onChange={(e) => setTitle(e.target.value)}
        placeholder="Nhập tiêu đề vào đây"
        style={{ display: "block" }}
      />
      {/* input Call API */}
      <button onClick={postAPI}>Post</button>
      <div>
        <ul>
          {posts.map((post) => (
            <li key={post.id}>{post.title}</li>
          ))}
        </ul>
      </div>
    </div>
  );
}
