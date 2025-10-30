import { useEffect, useState } from "react";

function PreviewAvarta() {
  const [avatar, setAvatar] = useState();
  useEffect(() => {
    return () => {
      avatar && URL.revokeObjectURL(avatar.preview);
    };
  }, [avatar]);
  const hanldePreview = (e) => {
    const file = e.target.files[0];
    file.preview = URL.createObjectURL(file);
    setAvatar(file);
  };
  return (
    <div>
      <input type="file" onChange={hanldePreview} />;
      {avatar && <img src={avatar.preview} alt="mẫu" width="80%" />}
    </div>
  );
}
export default PreviewAvarta;
