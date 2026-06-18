import React from "react";
import { useDispatch } from "react-redux";
import { addItem } from "../redux/CartSlice";

const plants = [
  {
    id: 1,
    name: "Snake Plant",
    price: 15,
    image: "https://via.placeholder.com/150",
  },
  {
    id: 2,
    name: "Peace Lily",
    price: 20,
    image: "https://via.placeholder.com/150",
  },
  {
    id: 3,
    name: "Aloe Vera",
    price: 12,
    image: "https://via.placeholder.com/150",
  },
  {
    id: 4,
    name: "Spider Plant",
    price: 18,
    image: "https://via.placeholder.com/150",
  },
];

function ProductList() {
  const dispatch = useDispatch();

  const handleAddToCart = (plant) => {
    dispatch(addItem(plant));
  };

  return (
    <div>
      <h1>Paradise Nursery</h1>

      <div
        style={{
          display: "grid",
          gridTemplateColumns: "repeat(auto-fit, minmax(200px, 1fr))",
          gap: "20px",
          padding: "20px",
        }}
      >
        {plants.map((plant) => (
          <div
            key={plant.id}
            style={{
              border: "1px solid #ddd",
              padding: "15px",
              borderRadius: "8px",
              textAlign: "center",
            }}
          >
            <img
              src={plant.image}
              alt={plant.name}
              width="150"
              height="150"
            />

            <h3>{plant.name}</h3>
            <p>${plant.price}</p>

            <button onClick={() => handleAddToCart(plant)}>
              Add to Cart
            </button>
          </div>
        ))}
      </div>
    </div>
  );
}

export default ProductList;