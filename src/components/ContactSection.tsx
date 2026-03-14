import { MapPin, Phone, Clock } from "lucide-react";
import { Button } from "@/components/ui/button";
import { useState } from "react";

const ContactSection = () => {
  const [form, setForm] = useState({ name: "", email: "", message: "" });

  return (
    <section id="contact" className="py-20">
      <div className="container">
        <h2 className="text-3xl sm:text-4xl font-extrabold text-center mb-12">
          <span className="text-primary">Contact</span> Us
        </h2>
        <div className="grid grid-cols-1 md:grid-cols-2 gap-12">
          <div className="space-y-6">
            <div className="flex gap-4">
              <MapPin className="text-primary shrink-0 mt-1" size={24} />
              <div>
                <h4 className="font-bold text-foreground">Address</h4>
                <p className="text-muted-foreground">Main Street, Downtown, City</p>
              </div>
            </div>
            <div className="flex gap-4">
              <Phone className="text-primary shrink-0 mt-1" size={24} />
              <div>
                <h4 className="font-bold text-foreground">Phone</h4>
                <p className="text-muted-foreground">+91 98765 43210</p>
              </div>
            </div>
            <div className="flex gap-4">
              <Clock className="text-primary shrink-0 mt-1" size={24} />
              <div>
                <h4 className="font-bold text-foreground">Hours</h4>
                <p className="text-muted-foreground">Mon-Sun: 11:00 AM - 11:00 PM</p>
              </div>
            </div>
          </div>
          <form
            className="space-y-4"
            onSubmit={(e) => {
              e.preventDefault();
              setForm({ name: "", email: "", message: "" });
            }}
          >
            <input
              type="text"
              placeholder="Your Name"
              value={form.name}
              onChange={(e) => setForm({ ...form, name: e.target.value })}
              className="w-full p-3 rounded-md border border-border bg-card text-foreground placeholder:text-muted-foreground focus:outline-none focus:ring-2 focus:ring-ring"
            />
            <input
              type="email"
              placeholder="Your Email"
              value={form.email}
              onChange={(e) => setForm({ ...form, email: e.target.value })}
              className="w-full p-3 rounded-md border border-border bg-card text-foreground placeholder:text-muted-foreground focus:outline-none focus:ring-2 focus:ring-ring"
            />
            <textarea
              placeholder="Your Message"
              rows={5}
              value={form.message}
              onChange={(e) => setForm({ ...form, message: e.target.value })}
              className="w-full p-3 rounded-md border border-border bg-card text-foreground placeholder:text-muted-foreground focus:outline-none focus:ring-2 focus:ring-ring resize-none"
            />
            <Button variant="hero" size="lg" type="submit">
              Send Message
            </Button>
          </form>
        </div>
      </div>
    </section>
  );
};

export default ContactSection;
