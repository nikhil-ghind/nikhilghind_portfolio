"use client";

import { useState } from "react";
import { Mail, Send } from "lucide-react";
import { Button } from "./ui/button";

export default function Contact() {
  const [formData, setFormData] = useState({
    name: "",
    email: "",
    message: ""
  });

  const handleChange = (e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement>) => {
    setFormData({
      ...formData,
      [e.target.name]: e.target.value
    });
  };

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    const mailtoLink = `mailto:nikhilghind19@gmail.com?subject=Portfolio Contact from ${formData.name}&body=${encodeURIComponent(`Name: ${formData.name}\nEmail: ${formData.email}\n\nMessage:\n${formData.message}`)}`;
    window.location.href = mailtoLink;
  };

  return (
    <section id="contact" className="scroll-mt-16 lg:mt-16">
      <div className="mb-4 lg:px-6">
        <h2 className="text-2xl font-bold tracking-tight">
          Get In Touch
        </h2>
      </div>
      <div className="flex flex-col gap-4 lg:px-6 mb-6">
        <p className="lg:text-lg lg:text-start text-muted-foreground">
          If you&#39;re considering my contribution, have a question, or just
          want to say hi, you can count on hearing back from me!
        </p>
      </div>
      <form onSubmit={handleSubmit} className="flex flex-col gap-4 lg:px-6">
        <div className="flex flex-col gap-2">
          <label htmlFor="name" className="text-sm font-medium text-foreground">
            Name
          </label>
          <input
            type="text"
            id="name"
            name="name"
            value={formData.name}
            onChange={handleChange}
            required
            className="px-4 py-2 rounded-md border border-input bg-background text-foreground focus:outline-none focus:ring-2 focus:ring-ring"
            placeholder="Your name"
          />
        </div>
        <div className="flex flex-col gap-2">
          <label htmlFor="email" className="text-sm font-medium text-foreground">
            Email
          </label>
          <input
            type="email"
            id="email"
            name="email"
            value={formData.email}
            onChange={handleChange}
            required
            className="px-4 py-2 rounded-md border border-input bg-background text-foreground focus:outline-none focus:ring-2 focus:ring-ring"
            placeholder="your.email@example.com"
          />
        </div>
        <div className="flex flex-col gap-2">
          <label htmlFor="message" className="text-sm font-medium text-foreground">
            Message
          </label>
          <textarea
            id="message"
            name="message"
            value={formData.message}
            onChange={handleChange}
            required
            rows={5}
            className="px-4 py-2 rounded-md border border-input bg-background text-foreground focus:outline-none focus:ring-2 focus:ring-ring resize-none"
            placeholder="Your message..."
          />
        </div>
        <Button type="submit" variant="default" className="w-full sm:w-auto self-start flex items-center gap-2">
          <Send className="h-4 w-4" />
          Send Message
        </Button>
      </form>
      <div className="mt-6 lg:px-6">
        <p className="text-sm text-muted-foreground">
          Or email me directly at{" "}
          <a
            href="mailto:nikhilghind19@gmail.com"
            className="text-primary hover:underline"
          >
            nikhilghind19@gmail.com
          </a>
        </p>
      </div>
    </section>
  );
}
