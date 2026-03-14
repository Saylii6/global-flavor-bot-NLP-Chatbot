const testimonials = [
  {
    text: "\"The best Indian food I've ever had! The Butter Chicken is absolutely divine. Will definitely be coming back.\"",
    name: "Priya Sharma",
    role: "Regular Customer",
  },
  {
    text: "\"Amazing ambiance and incredible food. The Chicken Biryani is perfectly spiced and so flavorful.\"",
    name: "Rahul Patel",
    role: "Food Blogger",
  },
  {
    text: "\"Snehal Food's never disappoints. Their Masala Dosa is crispy perfection every single time!\"",
    name: "Anita Deshmukh",
    role: "Local Guide",
  },
];

const TestimonialsSection = () => {
  return (
    <section id="testimonials" className="py-20 bg-surface">
      <div className="container">
        <h2 className="text-3xl sm:text-4xl font-extrabold text-center mb-12">
          What <span className="text-primary">People Say</span>
        </h2>
        <div className="flex gap-8 overflow-x-auto pb-4 snap-x snap-mandatory scrollbar-none">
          {testimonials.map((t) => (
            <div
              key={t.name}
              className="min-w-[300px] flex-1 bg-card p-8 rounded-lg shadow-card snap-start"
            >
              <p className="text-muted-foreground italic mb-6 leading-relaxed">{t.text}</p>
              <div>
                <h4 className="font-bold text-foreground">{t.name}</h4>
                <p className="text-sm text-muted-foreground">{t.role}</p>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default TestimonialsSection;
