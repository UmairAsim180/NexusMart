import { NextResponse } from 'next/server';
import connectDB from '@/lib/db';
import Product from '@/models/Product';
const sampleProducts = [
  {
    name: "Urban Oversized Hoodie",
    description: "Premium heavyweight cotton blend hoodie with a modern oversized fit. Perfect for street style.",
    price: 85,
    category: "Clothing",
    images: ["https://images.unsplash.com/photo-1556821840-3a63f95609a7?w=1080&auto=format&fit=crop"],
    sizes: ["S", "M", "L", "XL"],
    colors: ["Jet Black", "Heather Grey"],
    stock: 25,
    isFeatured: true
  },
  {
    name: "Minimalist Leather Sneakers",
    description: "Clean, low-profile sneakers crafted from Italian calfskin leather with a durable rubber sole.",
    price: 150,
    category: "Clothing",
    images: ["https://images.unsplash.com/photo-1549298916-b41d501d3772?w=1080&auto=format&fit=crop"],
    sizes: ["M", "L"],
    colors: ["White", "Beige"],
    stock: 12,
    isFeatured: true
  },
  {
    name: "Signature Tailored Blazer",
    description: "A sharp, slim-fit blazer designed for versatility from office to evening events.",
    price: 210,
    category: "Clothing",
    images: ["https://images.unsplash.com/photo-1591047139829-d91aecb6caea?w=1080&auto=format&fit=crop"],
    sizes: ["M", "L", "XL"],
    colors: ["Navy", "Charcoal"],
    stock: 8,
    isFeatured: false
  },
  {
    name: "Classic Crewneck Tee",
    description: "Ultra-soft Pima cotton t-shirt. A fundamental building block for any wardrobe.",
    price: 35,
    category: "Clothing",
    images: ["https://images.unsplash.com/photo-1521572163474-6864f9cf17ab?w=1080&auto=format&fit=crop"],
    sizes: ["S", "M", "L", "XL"],
    colors: ["White", "Black", "Olive"],
    stock: 50,
    isFeatured: false
  },
  {
    name: "Studio Headphones Pro",
    description: "Active noise-canceling wireless headphones with 40-hour battery life and high-fidelity sound.",
    price: 299,
    category: "Electronics",
    images: ["https://images.unsplash.com/photo-1505740420928-5e560c06d30e?w=1080&auto=format&fit=crop"],
    sizes: [],
    colors: ["Silver", "Black"],
    stock: 15,
    isFeatured: true
  },
  {
    name: "Smart Fitness Watch",
    description: "Track your workouts, heart rate, and sleep with this sleek, water-resistant smartwatch.",
    price: 199,
    category: "Electronics",
    images: ["https://images.unsplash.com/photo-1523275335684-37898b6baf30?w=1080&auto=format&fit=crop"],
    sizes: [],
    colors: ["Rose Gold", "Space Grey"],
    stock: 20,
    isFeatured: false
  }
];

export async function GET(req: Request) {
  await connectDB();
  try {
    // const body = await req.json();
    const products = await Product.insertMany(sampleProducts)
    return NextResponse.json({ message: 'Success' }, { status: 200 });
  } catch (error: any) {
    return NextResponse.json({ error: error.message }, { status: 500 });
  }
}