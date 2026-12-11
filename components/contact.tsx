"use client";
import { useState, type FormEvent } from "react";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Textarea } from "@/components/ui/textarea";
import { ToggleGroup, ToggleGroupItem } from "@/components/ui/toggle-group";
import { addDoc, collection, serverTimestamp } from "firebase/firestore";
import { budgets } from "@/lib/data";
import { db, firebaseReady } from "@/lib/firebase";
import { Reveal, SectionHeading } from "./reveal";

export function Contact() {
  const [budget, setBudget] = useState(budgets[0]);
  const [status, setStatus] = useState<"idle" | "sending" | "sent" | "error">(
    "idle",
  );
  const [name, setName] = useState("");

  async function onSubmit(e: FormEvent<HTMLFormElement>) {
    e.preventDefault();
    const form = e.currentTarget;
    const f = Object.fromEntries(new FormData(form)) as Record<string, string>;
    setName(f.name);
    if (!firebaseReady) {
      console.log("Firebase not configured", { ...f, budget });
      setStatus("sent");
      return;
    }
    setStatus("sending");
    try {
      // Saved to "inquiries". The Trigger Email extension watches this collection
      // and emails the `message` to the `to` address.
      await addDoc(collection(db(), "inquiries"), {
        name: f.name,
        email: f.email,
        budget,
        details: f.details ?? "",
        createdAt: serverTimestamp(),
        to: process.env.NEXT_PUBLIC_INQUIRY_TO,
        replyTo: f.email,
        message: {
          subject: `New inquiry from ${f.name} (${budget})`,
          text: `Name: ${f.name}\nEmail: ${f.email}\nBudget: ${budget}\n\n${f.details ?? ""}`,
        },
      });
      fetch("/api/notify", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          name: f.name,
          email: f.email,
          budget,
          details: f.details ?? "",
        }),
      }).catch(() => {}); // the inquiry is already saved, so a failed email never blocks the visitor
      form.reset();
      setStatus("sent");
    } catch (err) {
      console.error(err);
      setStatus("error");
    }
  }

  return (
    <section id="contact" className="border-t py-[90px]">
      <SectionHeading eyebrow="Contact" title="Let’s make your next video." />
      <Reveal
        as="form"
        onSubmit={onSubmit}
        className="grid max-w-[560px] gap-3.5"
      >
        <Input
          name="name"
          placeholder="Name"
          required
          className="h-12 rounded-xl bg-card"
        />
        <Input
          name="email"
          type="email"
          placeholder="Email"
          required
          className="h-12 rounded-xl bg-card"
        />
        <ToggleGroup
          type="single"
          value={budget}
          onValueChange={(v) => v && setBudget(v)}
          className="justify-start gap-2"
        >
          {budgets.map((b) => (
            <ToggleGroupItem
              key={b}
              value={b}
              variant="outline"
              className="rounded-full! px-4 data-[state=on]:bg-primary data-[state=on]:text-primary-foreground"
            >
              {b}
            </ToggleGroupItem>
          ))}
        </ToggleGroup>
        <Textarea
          name="details"
          maxLength={4000}
          rows={4}
          placeholder="Tell me about your project"
          className="rounded-xl bg-card"
        />
        <Button
          type="submit"
          disabled={status === "sending"}
          className="h-auto justify-self-start rounded-full bg-accent px-7 py-3.5 font-semibold text-accent-foreground hover:bg-accent/90"
        >
          {status === "sending" ? "Sending…" : "Send inquiry"}
        </Button>
        <small className="text-muted-foreground" aria-live="polite">
          {status === "sent"
            ? `Thanks ${name}! I’ll reply within one working day.`
            : status === "error"
              ? "Your inquiry didn’t send. Check your connection and try again, or email me directly."
              : "Replies within one working day"}
        </small>
      </Reveal>
    </section>
  );
}
