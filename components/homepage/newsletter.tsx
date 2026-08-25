"use client";

import { useState } from "react";
import { newsletter } from "@/data/homepage";
import { Container } from "@/components/ui/container";
import { Input } from "@/components/ui/input";
import { Button } from "@/components/ui/button";

export function Newsletter() {
  const [email, setEmail] = useState("");
  const [submitted, setSubmitted] = useState(false);

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (email.trim()) {
      setSubmitted(true);
      setEmail("");
    }
  };

  return (
    <section className="py-0">
      <div className="bg-primary px-6 py-14 text-center md:px-16 md:py-20">
        <Container>
          <h2 className="font-display text-4xl text-white md:text-6xl">{newsletter.title}</h2>
          <p className="mx-auto mt-3 max-w-lg text-white/85">{newsletter.description}</p>
          {submitted ? (
            <p className="mt-8 text-sm font-semibold text-accent">Thank you for subscribing!</p>
          ) : (
            <form onSubmit={handleSubmit} className="mx-auto mt-8 flex max-w-md flex-col gap-3 sm:flex-row">
              <Input
                type="email"
                placeholder={newsletter.placeholder}
                value={email}
                onChange={(e) => setEmail(e.target.value)}
                required
                className="flex-1 border-transparent bg-white text-charcoal placeholder:text-muted-foreground"
              />
              <Button
                type="submit"
                size="lg"
                className="shrink-0 rounded-md bg-charcoal font-heading font-semibold text-white hover:bg-charcoal/90"
              >
                {newsletter.buttonText}
              </Button>
            </form>
          )}
        </Container>
      </div>
    </section>
  );
}
