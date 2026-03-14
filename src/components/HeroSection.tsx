import { Button } from "@/components/ui/button";
import heroBg from "@/assets/hero-bg.jpg";

const HeroSection = () => {
  return (
    <section
      id="home"
      className="relative min-h-screen flex items-center justify-center text-center"
    >
      <div
        className="absolute inset-0 bg-cover bg-center"
        style={{ backgroundImage: `url(${heroBg})` }}
      >
        <div className="absolute inset-0 bg-foreground/60" />
      </div>
      <div className="relative z-10 container max-w-3xl">
        <h1 className="text-4xl sm:text-5xl lg:text-7xl font-extrabold text-primary-foreground mb-6 animate-fade-in-up">
          Delicious Food For Your Cravings
        </h1>
        <p className="text-lg sm:text-xl text-primary-foreground/80 mb-10 mx-auto max-w-xl">
          Experience the authentic flavors and traditional recipes at Snehal Food's
        </p>
        <Button variant="hero" size="lg">
          Explore Menu
        </Button>
      </div>
    </section>
  );
};

export default HeroSection;
