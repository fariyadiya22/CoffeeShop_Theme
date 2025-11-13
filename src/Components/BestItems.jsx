import best1 from "../assets/best1.jpg";
import best2 from "../assets/best2.jpg";
import best3 from "../assets/best3.jpg";

const BestItems = () => {
  const best = [
    { img: best1, name: "Caramel Latte" },
    { img: best2, name: "Cold Brew" },
    { img: best3, name: "Mocha Delight" },
  ];

  return (
    <section id="best" className="py-16 bg-base-200">
      <h2 className="text-4xl font-bold text-center mb-10">Best Sellers</h2>
      <div className="grid md:grid-cols-3 gap-10 justify-items-center">
        {best.map((b, i) => (
          <div key={i} className="card w-72 bg-base-100 shadow-xl hover:scale-105 transition">
            <figure><img src={b.img} alt={b.name} /></figure>
            <div className="card-body text-center">
              <h3 className="text-xl font-semibold">{b.name}</h3>
            </div>
          </div>
        ))}
      </div>
    </section>
  );
};

export default BestItems;
