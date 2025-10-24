export const DUMMY_BARBERS = [
  {
    id: "b1",
    name: "Fade Factory",
    rating: 4.8,
    reviews: 182,
    distance: 0.7,
    price: "$$",
    specialties: ["Skin Fade", "Beard Trim"],
    image: "https://images.unsplash.com/photo-1585747860715-2ba37e788b70?q=80&w=1200&auto=format&fit=crop"
  },
  {
    id: "b2",
    name: "Clip & Rip",
    rating: 4.6,
    reviews: 96,
    distance: 1.3,
    price: "$$$",
    specialties: ["Buzz Cut", "Line Up"],
    image: "https://images.unsplash.com/photo-1585747860715-2ba37e788b70?q=80&w=1200&auto=format&fit=crop"
  },
  {
    id: "b3",
    name: "Sharp House",
    rating: 4.9,
    reviews: 403,
    distance: 2.1,
    price: "$$",
    specialties: ["Pompadour", "Hot Towel"],
    image: "https://images.unsplash.com/photo-1585747860715-2ba37e788b70?q=80&w=1200&auto=format&fit=crop"
  },
  {
    id: "b4",
    name: "Downtown Blends",
    rating: 4.7,
    reviews: 240,
    distance: 0.4,
    price: "$$",
    specialties: ["Mid Fade", "Kids Cut"],
    image: "https://images.unsplash.com/photo-1585747860715-2ba37e788b70?q=80&w=1200&auto=format&fit=crop"
  }
];

export const timeSlotsByDay: Record<string, string[]> = {
  Today: ["10:00 AM", "10:30 AM", "11:15 AM", "1:00 PM", "2:45 PM", "4:30 PM"],
  Tomorrow: ["9:15 AM", "10:00 AM", "12:30 PM", "3:00 PM", "5:15 PM"],
  "This Weekend": ["10:00 AM", "11:30 AM", "1:00 PM", "2:15 PM"]
};