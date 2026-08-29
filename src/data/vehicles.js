// src/data/vehicles.js

export const vehicles = [
  {
    id: "corolla",
    name: "Toyota Corolla",
    category: "Economy Sedan",
    // Working premium sedan image
    image: "https://images.unsplash.com/photo-1590362891991-f776e747a588?auto=format&fit=crop&w=900&q=80",
    passengers: 4,
    luggage: 2,
    ac: true,
    driver: true,
  },
  {
    id: "civic",
    name: "Honda Civic",
    category: "Executive Sedan",
    image: "https://images.unsplash.com/photo-1537984822441-cff330075342?auto=format&fit=crop&w=900&q=80",
    passengers: 4,
    luggage: 2,
    ac: true,
    driver: true,
  },
  {
    id: "yaris",
    name: "Toyota Yaris",
    category: "Economy Sedan",
    image: "https://images.unsplash.com/photo-1552519507-da3b142c6e3d?auto=format&fit=crop&w=900&q=80",
    passengers: 4,
    luggage: 2,
    ac: true,
    driver: true,
  },
  {
    id: "city",
    name: "Honda City",
    category: "Comfort Sedan",
    image: "https://images.unsplash.com/photo-1605559424843-9e4c228bf1c2?auto=format&fit=crop&w=900&q=80",
    passengers: 4,
    luggage: 2,
    ac: true,
    driver: true,
  },
  {
    id: "fortuner",
    name: "Toyota Fortuner",
    category: "Premium SUV",
    image: "https://images.unsplash.com/photo-1533473359331-0135ef1b58bf?auto=format&fit=crop&w=900&q=80",
    passengers: 7,
    luggage: 4,
    ac: true,
    driver: true,
  },
  {
    id: "prado",
    name: "Toyota Prado",
    category: "Luxury SUV",
    image: "https://images.unsplash.com/photo-1606016159991-dfe4f2746ad5?auto=format&fit=crop&w=900&q=80",
    passengers: 7,
    luggage: 5,
    ac: true,
    driver: true,
  },
  {
    id: "hiace",
    name: "Toyota Hiace / APV",
    category: "Family Van",
    image: "https://images.unsplash.com/photo-1549317661-bd32c8ce0db2?auto=format&fit=crop&w=900&q=80",
    passengers: 12,
    luggage: 8,
    ac: true,
    driver: true,
  },
];

// Subset shown on the home page
export const featuredVehicleIds = ["corolla", "civic", "fortuner", "prado"];