import { useState } from "react";
import FormMethod from "./FormMethod";
import FormReuse from "./FormReuse";

function Order() {
  const [formData, setFormData] = useState({
    fullName: "",
    cloth: "",
  });

  const handleChange = (e) => {
    setFormData({
      ...formData,
      [e.target.name]: e.target.value,
    });
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    console.log("Order submitted:", formData);
  };

  return (
    <FormReuse title="Place an Order Now" onSubmit={handleSubmit}>
      <FormMethod
        label="Full name"
        type="text"
        name="fullName"
        value={formData.fullName}
        onChange={handleChange}
        placeholder="Enter your full name"
      />

      <FormMethod
        label="What cloth would you like to buy"
        type="text"
        name="cloth"
        value={formData.cloth}
        onChange={handleChange}
        placeholder="Enter cloth type"
      />
    </FormReuse>
  );
}

export default Order;