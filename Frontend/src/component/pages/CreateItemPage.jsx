
import { useState } from "react";
import { useNavigate } from "react-router";
import ImageUpload from "./ImageUpload";

function CreateItemPage() {
  const navigate = useNavigate();

  const [selectedImage, setSelectedImage] = useState(null);

  const [formData, setFormData] = useState({
    name: "",
    category: "textbooks",
    price: "",
    description: "",
  });

  const handleChange = (event) => {
    const { name, value } = event.target;

    setFormData((previous) => ({
      ...previous,
      [name]: value,
    }));
  };

  const handlePublish = () => {
    if (
      !formData.name.trim() ||
      !formData.price ||
      !formData.description.trim() ||
      !selectedImage
    ) {
      alert("Please fill in all fields and upload a product image.");
      return;
    }

    if (Number(formData.price) <= 0) {
      alert("Price must be greater than zero.");
      return;
    }

    const reader = new FileReader();

    reader.onload = () => {
      try {
        const savedProducts = JSON.parse(
          localStorage.getItem("unitrade_products") || "[]"
        );

        const newProduct = {
          id: Date.now(),
          name: formData.name.trim(),
          category: formData.category,
          price: Number(formData.price),
          description: formData.description.trim(),
          image: reader.result,
        };

        localStorage.setItem(
          "unitrade_products",
          JSON.stringify([newProduct, ...savedProducts])
        );

        alert("Product published successfully!");

        navigate("/browse");
      } catch (error) {
        alert(
          "Could not save the product. Try using a smaller image."
        );
      }
    };

    reader.onerror = () => {
      alert("Could not read the selected image.");
    };

    reader.readAsDataURL(selectedImage);
  };

  return (
    <div className="create-item-page">
      <div className="create-item-container">
        <h1>Create New Item</h1>

        <p className="create-subtitle">
          Add a new product and share it with other students.
        </p>

        <div className="create-item-card">
          <form
            onSubmit={(event) => {
              event.preventDefault();
              handlePublish();
            }}
          >
            <label>Product Name</label>
            <input
              type="text"
              name="name"
              placeholder="Enter product name"
              value={formData.name}
              onChange={handleChange}
              required
            />

            <label>Category</label>
            <select
              name="category"
              value={formData.category}
              onChange={handleChange}
              required
            >
              <option value="textbooks">Textbooks</option>
              <option value="electronics">Electronics</option>
              <option value="supplies">Study Supplies</option>
              <option value="accessories">Accessories</option>
              <option value="others">Others</option>
            </select>

            <label>Price (EGP)</label>
            <input
              type="number"
              name="price"
              placeholder="Enter price"
              min="1"
              value={formData.price}
              onChange={handleChange}
              required
            />

            <label>Description</label>
            <textarea
              name="description"
              placeholder="Describe your product..."
              rows="4"
              value={formData.description}
              onChange={handleChange}
              required
            />

            <ImageUpload onImageSelect={setSelectedImage} />

            <button
              type="submit"
              className="publish-button"
            >
              Publish Item
            </button>
          </form>
        </div>
      </div>
    </div>
  );
}

export default CreateItemPage;
