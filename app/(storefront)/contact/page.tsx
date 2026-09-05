import { Mail, Phone, MapPin } from "lucide-react";
import { Input, Label, Textarea } from "@/components/ui/Input";
import { Button } from "@/components/ui/Button";
import { getSettings } from "@/lib/db/repo";

export default async function ContactPage() {
  const settings = getSettings();

  return (
    <div className="mx-auto max-w-4xl px-6 py-14">
      <h1 className="text-3xl font-bold">Contact Us</h1>
      <p className="mt-2 text-[var(--text-secondary)]">We usually respond within a few hours.</p>

      <div className="mt-8 grid gap-8 lg:grid-cols-2">
        <div className="space-y-4">
          <div className="flex items-center gap-3 text-sm"><Mail className="size-5 text-brand-600" /> {settings.supportEmail}</div>
          <div className="flex items-center gap-3 text-sm"><Phone className="size-5 text-brand-600" /> {settings.supportPhone}</div>
          <div className="flex items-center gap-3 text-sm"><MapPin className="size-5 text-brand-600" /> Lahore, Pakistan</div>
        </div>
        <form className="card-surface space-y-4 p-5">
          <div><Label>Name</Label><Input placeholder="Your name" /></div>
          <div><Label>Email</Label><Input type="email" placeholder="you@example.com" /></div>
          <div><Label>Message</Label><Textarea placeholder="How can we help?" /></div>
          <Button type="submit" className="w-full">Send Message</Button>
        </form>
      </div>
    </div>
  );
}
