import React, { useState } from "react";
import { ThreeCircles } from "react-loader-spinner";
import { API_URL } from "../../data/apiPath";

const AddFirm = () => {
  const [formData, setFormData] = useState({
    firmName: "",
    area: "",
    offer: "",
    categories: [],
    regions: [],
  });

  const [file, setFile] = useState(null);
  const [loading, setLoading] = useState(false);

  const toggleCheckbox = (key, value) => {
    setFormData((prev) => ({
      ...prev,
      [key]: prev[key].includes(value)
        ? prev[key].filter((item) => item !== value)
        : [...prev[key], value],
    }));
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    setLoading(true);

    try {
      const token = localStorage.getItem("loginToken");
      if (!token) return alert("Please login first!");

      const payload = new FormData();
      payload.append("firmName", formData.firmName);
      payload.append("area", formData.area);
      payload.append("offer", formData.offer);
      payload.append("image", file);

      formData.categories.forEach((c) => payload.append("category", c));
      formData.regions.forEach((r) => payload.append("region", r));

      const res = await fetch(`${API_URL}/firm/add-firm`, {
        method: "POST",
        headers: { token },
        body: payload,
      });

      const data = await res.json();

      if (res.ok) {
        alert("Firm added successfully ✔️");
        localStorage.setItem("firmId", data.firmId);
        localStorage.setItem("firmName", data.vendorFirmName);
        window.location.reload();
      } else {
        alert(data.message || "Failed to add firm");
      }
    } catch (err) {
      alert("Server connection failed");
    }

    setLoading(false);
  };

  return (
    <div className="firm-section">
      {loading && (
        <div className="loader">
          <ThreeCircles height={100} width={100} color="#ff3d00" />
        </div>
      )}

      {!loading && (
        <form className="firm-form" onSubmit={handleSubmit}>
          <h2>Add Your Restaurant / Firm</h2>

          {/* Firm Name */}
          <label>Firm Name</label>
          <input
            type="text"
            placeholder="Eg: Meghana Foods"
            value={formData.firmName}
            onChange={(e) =>
              setFormData({ ...formData, firmName: e.target.value })
            }
          />

          {/* Area */}
          <label>Area / Location</label>
          <input
            type="text"
            placeholder="Eg: Ameerpet"
            value={formData.area}
            onChange={(e) => setFormData({ ...formData, area: e.target.value })}
          />

          {/* Categories */}
          <label>Categories</label>
          <div className="checkbox-group">
            {["veg", "non-veg"].map((item) => (
              <div key={item} className="checkbox-item">
                <input
                  type="checkbox"
                  checked={formData.categories.includes(item)}
                  onChange={() => toggleCheckbox("categories", item)}
                />
                <span>{item.toUpperCase()}</span>
              </div>
            ))}
          </div>

          {/* Offer */}
          <label>Offer %</label>
          <input
            type="text"
            placeholder="Eg: 20%"
            value={formData.offer}
            onChange={(e) =>
              setFormData({ ...formData, offer: e.target.value })
            }
          />

          {/* Regions */}
          <label>Food Type</label>
          <div className="checkbox-group">
            {["south-indian", "north-indian", "chinese", "bakery"].map(
              (item) => (
                <div key={item} className="checkbox-item">
                  <input
                    type="checkbox"
                    checked={formData.regions.includes(item)}
                    onChange={() => toggleCheckbox("regions", item)}
                  />
                  <span>{item.replace("-", " ")}</span>
                </div>
              )
            )}
          </div>

          {/* Image */}
          <label>Firm Image</label>
          <input type="file" onChange={(e) => setFile(e.target.files[0])} />

          <button className="submit-btn">Submit</button>
        </form>
      )}
    </div>
  );
};

export default AddFirm;
