// src/Components/Menu.jsx
import React from "react";

const menuItems = [
  { name: "Espresso", price: "BDT 900", img: "https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcQrjyHlkViXf1t9FlpAnmlozT9DZSvPbFi-Lg&s" },
  { name: "Cappuccino", price: "BDT 700", img: "https://www.ktclubs.com/cdn/shop/products/1_13_b11955e7-e037-4c72-a245-54d7a78d7a7e.jpg?v=1708091946&width=750" },
  { name: "Latte", price: "BDT 700", img: "https://www.javapresse.com/cdn/shop/articles/JavaPresse_Coffee_Company_00665_x330_0c7b12c7-7b89-4577-962e-00e27d2e6886.webp?v=1713275153" },
  { name: "Iced Coffee", price: "BDT 600", img: "https://cloudassets.starbucks.com/is/image/sbuxcorp/IcedShakenEspresso?impolicy=1by1_tight_288&crop=495,495,810,810&wid=288&hei=288&qlt=85" },
  { name: "Flat White", price: "BDT 800", img: "https://gayathriscookspot.com/wp-content/uploads/2019/03/Caffe-Latte-3.jpg" },
  { name: "Mocha Delight", price: "BDT 500", img: "https://upload.wikimedia.org/wikipedia/commons/4/41/Coffee_with_milk_%28563800%29.jpg" },
  { name: "Caramel Latte", price: "BDT 800", img: "https://www.sharmispassions.com/wp-content/uploads/2012/07/espresso-coffee-recipe04-500x375.jpg" },
  { name: "Americano", price: "BDT 960", img: "https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcQsMOz9SGMTEIQyKovuOkVKSpRP_tdUP5rnJQ&s" },
  { name: "House Croissant", price: "BDT 890", img: "https://images.unsplash.com/photo-1530373239216-42518e6b4063?ixlib=rb-4.1.0&ixid=M3wxMjA3fDB8MHxzZWFyY2h8Mnx8Y29sZCUyMGNvZmZlZXxlbnwwfHwwfHx8MA%3D%3D&fm=jpg&q=60&w=3000" },
];

const Menu = () => {
  return (
    <section id="menu" className="py-16 bg-base-100">
      <h2 className="text-4xl font-bold text-center mb-12">Our Menu</h2>
      <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 gap-8 px-6">
        {menuItems.map((item, index) => (
          <div
            key={index}
            className="card bg-base-200 shadow-lg p-4 hover:shadow-xl transition transform hover:-translate-y-1"
          >
            {/* Image */}
            <img
              src={item.img}
              alt={item.name}
              className="w-full h-48 object-cover rounded-lg mb-4"
            />
            <h3 className="text-xl font-semibold">{item.name}</h3>
            <p className="text-primary font-bold mt-2">{item.price}</p>
          </div>
        ))}
      </div>
    </section>
  );
};

export default Menu;

