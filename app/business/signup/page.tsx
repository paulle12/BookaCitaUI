"use client";

import { useState } from "react";
import PageShell from "../../components/PageShell";
import { Card } from "../../components/Card";
import { Building2, Mail, Phone, MapPin } from "lucide-react";

export default function BusinessSignupPage() {
  const [form, setForm] = useState({
    businessName: "",
    email: "",
    phone: "",
    location: "",
  });

  const handleChange = (
    e: React.ChangeEvent<HTMLInputElement>
  ) => {
    const { name, value } = e.target;
    setForm((f) => ({ ...f, [name]: value }));
  };

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    // No API hookup required — demo only
    alert(
      `Submitted:\n\nBusiness: ${form.businessName}\nEmail: ${form.email}\nPhone: ${form.phone}\nLocation: ${form.location}`
    );
  };

  return (
    <PageShell title="Get listed — join BookaCita">
      <div className="max-w-xl mx-auto">
        <Card className="p-5 md:p-6">
          <div className="mb-4">
            <h2 className="text-xl md:text-2xl font-semibold">
              Create your business profile
            </h2>
            <p className="text-sm text-white/70 mt-1">
              Appear in local searches and let customers book you instantly.
            </p>
          </div>

          <form onSubmit={handleSubmit} className="space-y-4">
            {/* Business Name */}
            <div>
              <label
                htmlFor="businessName"
                className="block text-sm mb-1 text-white/80"
              >
                Business Name
              </label>
              <div className="relative">
                <input
                  id="businessName"
                  name="businessName"
                  value={form.businessName}
                  onChange={handleChange}
                  placeholder="e.g., Downtown Blends"
                  required
                  className="w-full rounded-xl border border-white/10 bg-white/5 px-4 py-3 pl-11 text-sm placeholder-white/50 focus:outline-none focus:ring-2 focus:ring-indigo-500"
                />
                <Building2 className="absolute left-3 top-1/2 -translate-y-1/2 h-5 w-5 text-white/50" />
              </div>
            </div>

            {/* Email */}
            <div>
              <label
                htmlFor="email"
                className="block text-sm mb-1 text-white/80"
              >
                Email
              </label>
              <div className="relative">
                <input
                  id="email"
                  name="email"
                  type="email"
                  value={form.email}
                  onChange={handleChange}
                  placeholder="you@business.com"
                  required
                  className="w-full rounded-xl border border-white/10 bg-white/5 px-4 py-3 pl-11 text-sm placeholder-white/50 focus:outline-none focus:ring-2 focus:ring-indigo-500"
                />
                <Mail className="absolute left-3 top-1/2 -translate-y-1/2 h-5 w-5 text-white/50" />
              </div>
            </div>

            {/* Phone */}
            <div>
              <label
                htmlFor="phone"
                className="block text-sm mb-1 text-white/80"
              >
                Phone
              </label>
              <div className="relative">
                <input
                  id="phone"
                  name="phone"
                  inputMode="tel"
                  value={form.phone}
                  onChange={handleChange}
                  placeholder="(555) 555-5555"
                  className="w-full rounded-xl border border-white/10 bg-white/5 px-4 py-3 pl-11 text-sm placeholder-white/50 focus:outline-none focus:ring-2 focus:ring-indigo-500"
                />
                <Phone className="absolute left-3 top-1/2 -translate-y-1/2 h-5 w-5 text-white/50" />
              </div>
            </div>

            {/* Location */}
            <div>
              <label
                htmlFor="location"
                className="block text-sm mb-1 text-white/80"
              >
                Location
              </label>
              <div className="relative">
                <input
                  id="location"
                  name="location"
                  value={form.location}
                  onChange={handleChange}
                  placeholder="Neighborhood or address"
                  className="w-full rounded-xl border border-white/10 bg-white/5 px-4 py-3 pl-11 text-sm placeholder-white/50 focus:outline-none focus:ring-2 focus:ring-indigo-500"
                />
                <MapPin className="absolute left-3 top-1/2 -translate-y-1/2 h-5 w-5 text-white/50" />
              </div>
            </div>

            <button
              type="submit"
              className="w-full rounded-xl bg-indigo-500 px-4 py-3 text-sm font-semibold hover:bg-indigo-400 active:scale-95 transition"
            >
              Sign up
            </button>
          </form>
        </Card>
      </div>
    </PageShell>
  );
}