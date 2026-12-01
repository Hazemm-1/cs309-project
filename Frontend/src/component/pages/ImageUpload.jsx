
import { useState } from "react";

function ImageUpload({ onImageSelect }) {
  const [preview, setPreview] = useState(null);

  const handleImageChange = (event) => {
    const file = event.target.files[0];

    if (!file) return;

    if (!file.type.startsWith("image/")) {
      alert("Please select an image.");
      event.target.value = "";
      return;
    }

    if (file.size > 2 * 1024 * 1024) {
      alert("Image size must be less than 2 MB.");
      event.target.value = "";
      return;
    }

    if (preview) {
      URL.revokeObjectURL(preview);
    }

    const imageURL = URL.createObjectURL(file);

    setPreview(imageURL);
    onImageSelect(file);
  };

  const removeImage = () => {
    if (preview) {
      URL.revokeObjectURL(preview);
    }

    setPreview(null);
    onImageSelect(null);
  };

  return (
    <div className="image-upload">
      <h3>Upload Product Image</h3>

      <input
        type="file"
        accept="image/*"
        onChange={handleImageChange}
      />

      {preview && (
        <div className="image-preview">
          <img src={preview} alt="Product Preview" />

          <button type="button" onClick={removeImage}>
            Remove Image
          </button>
        </div>
      )}
    </div>
  );
}

export default ImageUpload;
