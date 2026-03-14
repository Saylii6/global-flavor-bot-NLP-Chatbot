import aboutImg from "@/assets/about-restaurant.jpg";
import { Button } from "@/components/ui/button";

const AboutSection = () => {
  return (
    <section id="about" className="py-20 bg-surface">
      <div className="container">
        <h2 className="text-3xl sm:text-4xl font-extrabold text-center mb-12">
          <span className="text-primary">About</span> Us
        </h2>
        <div className="flex flex-col md:flex-row items-center gap-12">
          <div className="flex-1">
            <img
              src={aboutImg}
              alt="Snehal Food's restaurant interior"
              className="rounded-lg shadow-card w-full object-cover max-h-[400px]"
            />
          </div>
          <div className="flex-1 space-y-5">
            <h3 className="text-2xl font-bold text-primary">
              Welcome to Snehal Food's
            </h3>
            <p className="text-muted-foreground leading-relaxed">
              Founded in 2010, Snehal Food's has been serving delicious, authentic cuisine to food lovers. Our restaurant combines traditional recipes with modern cooking techniques to create a unique dining experience.
            </p>
            <p className="text-muted-foreground leading-relaxed">
              At Snehal Food's, we believe in using only the freshest ingredients to prepare our dishes. Our chefs are passionate about food and are dedicated to providing you with an unforgettable culinary journey.
            </p>
            <p className="text-muted-foreground leading-relaxed">
              Whether you're looking for a casual dining experience or a special celebration, Snehal Food's is the perfect destination for food enthusiasts.
            </p>
            <Button variant="hero">Contact Us</Button>
          </div>
        </div>
      </div>
    </section>
  );
};

export default AboutSection;
