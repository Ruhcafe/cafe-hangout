import React from "react";
import { Card, CardContent } from "@/components/ui/card";
import { Button } from "@/components/ui/button";

export default function CafeWebsite() {
  return (
    <div className="min-h-screen bg-neutral-50 text-neutral-900">
      {/* Hero Section */}
      <section className="relative h-[70vh] flex items-center justify-center bg-[url('https://images.unsplash.com/photo-1509042239860-f550ce710b93')] bg-cover bg-center">
        <div className="bg-black/50 absolute inset-0" />
        <div className="relative z-10 text-center text-white px-6">
          <h1 className="text-5xl font-bold mb-4">Hangout Haven Cafe</h1>
          <p className="text-lg mb-6">Fresh coffee. Cozy moments. Local flavors.</p>
          <Button className="text-lg px-6 py-3">View Menu</Button>
        </div>
      </section>

      {/* About Section */}
      <section className="max-w-6xl mx-auto py-16 px-6 grid md:grid-cols-2 gap-10 items-center">
        <img
          src="https://images.unsplash.com/photo-1521017432531-fbd92d768814"
          alt="Cafe interior"
          className="rounded-2xl shadow-lg"
        />
        <div>
          <h2 className="text-3xl font-semibold mb-4">About Us</h2>
          <p className="text-neutral-700 leading-relaxed">
            Hangout Haven Cafe is your neighborhood escape for handcrafted coffee,
            fresh pastries, and a welcoming atmosphere. We source locally and
            brew with care to make every cup memorable.
          </p>
        </div>
      </section>

      {/* Menu Section */}
      <section className="bg-neutral-100 py-16 px-6">
        <h2 className="text-3xl font-semibold text-center mb-10">Our Menu</h2>
        <div className="max-w-6xl mx-auto grid md:grid-cols-3 gap-6">
          {[
            { name: "Colf coffee", price: "INR40" },
            { name: "Cappuccino", price: "INR 40" },
            { name: "Tea Latte", price: "INR20" },
                    { name: "Kachori", price: "inr20" },
            { name: "Vada Paav", price: "INR20" },
            { name: "Patice", price: "INR25" },
          ].map((item) => (
            <Card key={item.name} className="rounded-2xl">
              <CardContent className="p-6 flex justify-between items-center">
                <span className="font-medium">{item.name}</span>
                <span className="text-neutral-600">{item.price}</span>
              </CardContent>
            </Card>
          ))}
        </div>
      </section>

      {/* Contact Section */}
      <section className="max-w-6xl mx-auto py-16 px-6 text-center">
        <h2 className="text-3xl font-semibold mb-4">Visit Us</h2>
        <p className="text-neutral-700 mb-6">
          13, shree krishna heavan CHS, Belavali, opposite fatima highschool, Badlapur, Maharashtra · Open daily 7am – 9pm
        </p>
        <Button>Get Directions</Button>
      </section>

      {/* Footer */}
      <footer className="bg-neutral-900 text-neutral-200 py-6 text-center">
        <p className="text-sm">© 2026 Hangout Haven Cafe. All rights reserved.</p>
      </footer>
    </div>
  );
}
