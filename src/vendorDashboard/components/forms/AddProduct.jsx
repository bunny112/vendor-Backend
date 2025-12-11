import React, { useState, useEffect } from "react";
import { API_URL } from "../../data/apiPath";
import { ThreeCircles } from "react-loader-spinner";

const AddProduct = () => {
  const [products, setProducts] = useState([]);
  const [loading, setLoading] = useState(false);

  // Form states
  const [productName, setProductName] = useState("");
  const [price, setPrice] = useState("");
  const [category, setCategory] = useState([]);
  const [bestSeller, setBestSeller] = useState(false);
  const [image, setImage] = useState(null);
  const [description, setDescription] = useState("");

  const loginToken = localStorage.getItem("loginToken");
  const firmId = localStorage.getItem("firmId");

  useEffect(() => {
    fetchProducts();
  }, []);

  const fetchProducts = async () => {
    if (!firmId || !loginToken) return;
    try {
      const res = await fetch(`${API_URL}/product/get-products/${firmId}`, {
        headers: {
          Authorization: `Bearer ${loginToken}`,
        },
      });
      const data = await res.json();
      if (res.ok) setProducts(data.products || []);
    } catch (err) {
      console.error("Failed to fetch products", err);
    }
  };

  const handleAddProduct = async (e) => {
    e.preventDefault();
    setLoading(true);
    try {
      const formData = new FormData();
      formData.append("productName", productName);
      formData.append("price", price);
      formData.append("description", description);
      formData.append("bestSeller", bestSeller);
      formData.append("image", image);
      category.forEach((value) => formData.append("category", value));

      const res = await fetch(`${API_URL}/product/add-product/${firmId}`, {
        method: "POST",
        headers: {
          Authorization: `Bearer ${loginToken}`,
        },
        body: formData,
      });

      const data = await res.json();
      if (res.ok) {
        alert("Product added!");
        setProductName("");
        setPrice("");
        setCategory([]);
        setBestSeller(false);
        setImage(null);
        setDescription("");
        fetchProducts(); // refresh product list
      } else {
        alert(data.message || "Failed to add product");
      }
    } catch (err) {
      console.error(err);
      alert("Failed to add product");
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="firmSection">
      {loading && (
        <div className="loaderSection">
          <ThreeCircles
            visible={loading}
            height={80}
            width={80}
            color="#4fa94d"
          />
        </div>
      )}

      {/* Add Product Form */}
      <form className="product-card" onSubmit={handleAddProduct}>
        <h2>Add Product</h2>
        <input
          type="text"
          placeholder="Product Name"
          value={productName}
          onChange={(e) => setProductName(e.target.value)}
        />
        <input
          type="number"
          placeholder="Price"
          value={price}
          onChange={(e) => setPrice(e.target.value)}
        />
        <textarea
          placeholder="Description"
          value={description}
          onChange={(e) => setDescription(e.target.value)}
          rows={3}
        />
        <div className="category-section">
          <label>Category</label>
          <div className="category-options">
            <label>
              <input
                type="checkbox"
                value="veg"
                checked={category.includes("veg")}
                onChange={(e) => {
                  const value = e.target.value;
                  setCategory((prev) =>
                    prev.includes(value)
                      ? prev.filter((i) => i !== value)
                      : [...prev, value]
                  );
                }}
              />
              Veg
            </label>
            <label>
              <input
                type="checkbox"
                value="non-veg"
                checked={category.includes("non-veg")}
                onChange={(e) => {
                  const value = e.target.value;
                  setCategory((prev) =>
                    prev.includes(value)
                      ? prev.filter((i) => i !== value)
                      : [...prev, value]
                  );
                }}
              />
              Non-Veg
            </label>
          </div>
        </div>

        <div className="best-seller-section">
          <label>Best Seller</label>
          <label>
            <input
              type="radio"
              value="true"
              checked={bestSeller === true}
              onChange={() => setBestSeller(true)}
            />
            Yes
          </label>
          <label>
            <input
              type="radio"
              value="false"
              checked={bestSeller === false}
              onChange={() => setBestSeller(false)}
            />
            No
          </label>
        </div>

        <input type="file" onChange={(e) => setImage(e.target.files[0])} />
        <button type="submit" className="submit-btn">
          Add Product
        </button>
      </form>

      {/* Product List as Cards */}
      <div className="product-grid">
        {products.map((prod) => (
          <div className="product-card-list" key={prod._id}>
            <img
              src={prod.imageUrl} // make sure your backend returns image URL
              alt={prod.productName}
            />
            <h3>{prod.productName}</h3>
            <p>Price: ₹{prod.price}</p>
            <p>Category: {prod.category.join(", ")}</p>
            {prod.bestSeller && <span className="badge">Best Seller</span>}
          </div>
        ))}
      </div>
    </div>
  );
};

export default AddProduct;
