import { useState } from "react";
import { Button } from "@/components/ui/button";
import masalaDosa from "@/assets/masala-dosa.jpg";
import idliSambar from "@/assets/idli-sambar.jpg";
import butterChicken from "@/assets/butter-chicken.jpg";
import paneerTikka from "@/assets/paneer-tikka.jpg";
import chickenBiryani from "@/assets/chicken-biryani.jpg";

type Category = "all" | "breakfast" | "lunch" | "dinner";

const menuItems = [
  { name: "Masala Dosa", price: "$8.99", desc: "Crispy rice crepe filled with spiced potato mixture, served with sambar and chutney.", img: masalaDosa, category: "breakfast" as Category },
  { name: "Idli Sambar", price: "$7.99", desc: "Steamed rice cakes served with lentil soup and coconut chutney.", img: idliSambar, category: "breakfast" as Category },
  { name: "Butter Chicken", price: "$14.99", desc: "Tender chicken cooked in a rich, creamy tomato sauce with butter and spices.", img: butterChicken, category: "lunch" as Category },
  { name: "Paneer Tikka Masala", price: "$13.99", desc: "Grilled cottage cheese cubes in a spiced tomato-based sauce.", img: paneerTikka, category: "lunch" as Category },
  { name: "Chicken Biryani", price: "$16.99", desc: "Fragrant basmati rice cooked with chicken, herbs, and spices.", img: chickenBiryani, category: "dinner" as Category },
];

const tabs: { label: string; value: Category }[] = [
  { label: "All", value: "all" },
  { label: "Breakfast", value: "breakfast" },
  { label: "Lunch", value: "lunch" },
  { label: "Dinner", value: "dinner" },
];

const MenuSection = () => {
  const [active, setActive] = useState<Category>("all");

  const filtered = active === "all" ? menuItems : menuItems.filter((i) => i.category === active);

  return (
    <section id="menu" className="py-20">
      <div className="container">
        <h2 className="text-3xl sm:text-4xl font-extrabold text-center mb-12">
          <span className="text-primary">Our</span> Menu
        </h2>

        <div className="flex justify-center gap-3 mb-10 flex-wrap">
          {tabs.map((tab) => (
            <Button
              key={tab.value}
              variant={active === tab.value ? "hero" : "pill"}
              size="sm"
              onClick={() => setActive(tab.value)}
            >
              {tab.label}
            </Button>
          ))}
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-8">
          {filtered.map((item) => (
            <div
              key={item.name}
              className="bg-card rounded-lg overflow-hidden shadow-card hover:shadow-card-hover hover:-translate-y-1 transition-all duration-300 group"
            >
              <div className="h-52 overflow-hidden">
                <img
                  src={item.img}
                  alt={item.name}
                  className="w-full h-full object-cover group-hover:scale-110 transition-transform duration-500"
                />
              </div>
              <div className="p-5">
                <div className="flex justify-between items-start mb-2">
                  <h3 className="text-lg font-bold text-foreground">{item.name}</h3>
                  <span className="text-primary font-bold">{item.price}</span>
                </div>
                <p className="text-muted-foreground text-sm mb-4">{item.desc}</p>
                <Button variant="hero" size="sm">
                  Order Now
                </Button>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default MenuSection;
