// src/data/mockData.js
export const mockProducts = [
    {
        _id: "1",
        name: "Premium Wireless Headphones",
        description: "High-quality wireless headphones with noise cancellation and premium sound quality. Perfect for music lovers and professionals.",
        price: 299.99,
        images: ["https://images.unsplash.com/photo-1505740420928-5e560c06d30e?w=500"],
        category: "Electronics",
        rating: 4.5,
        stock: 15,
        countInStock: 15,
        features: ["Noise Cancellation", "30hr Battery", "Wireless Charging"]
    },
    {
        _id: "2",
        name: "Designer Running Shoes",
        description: "Comfortable and stylish running shoes with advanced cushioning technology for maximum performance.",
        price: 129.99,
        images: ["https://images.unsplash.com/photo-1542291026-7eec264c27ff?w=500"],
        category: "Clothing",
        rating: 4.8,
        stock: 8,
        countInStock: 8,
        features: ["Lightweight", "Breathable", "Durable"]
    },
    {
        _id: "3",
        name: "Smart Home Assistant",
        description: "Voice-controlled smart home assistant with AI capabilities and smart home integration.",
        price: 89.99,
        images: ["https://images.unsplash.com/photo-1558089687-f282ffcbc0d4?w=500"],
        category: "Electronics",
        rating: 4.3,
        stock: 25,
        countInStock: 25,
        features: ["Voice Control", "Smart Home", "AI Assistant"]
    },
    {
        _id: "4",
        name: "Professional Camera",
        description: "4K professional camera with multiple lenses and accessories for photography enthusiasts.",
        price: 899.99,
        images: ["https://images.unsplash.com/photo-1502920917128-1aa500764cbd?w=500"],
        category: "Electronics",
        rating: 4.9,
        stock: 5,
        countInStock: 5,
        features: ["4K Video", "Interchangeable Lenses", "Professional Grade"]
    },
    {
        _id: "5",
        name: "Luxury Watch",
        description: "Elegant luxury watch with premium materials and precision engineering.",
        price: 459.99,
        images: ["https://images.unsplash.com/photo-1523170335258-f5ed11844a49?w=500"],
        category: "Accessories",
        rating: 4.7,
        stock: 12,
        countInStock: 12,
        features: ["Water Resistant", "Premium Materials", "Precision Movement"]
    },
    {
        _id: "6",
        name: "Gaming Laptop",
        description: "High-performance gaming laptop with advanced graphics and fast processing.",
        price: 1499.99,
        images: ["https://images.unsplash.com/photo-1603302576837-37561b2e2302?w=500"],
        category: "Electronics",
        rating: 4.6,
        stock: 7,
        countInStock: 7,
        features: ["High Performance", "Advanced Graphics", "Gaming Optimized"]
    }
];

export const mockCategories = [
    "Electronics", "Clothing", "Books", "Home", "Sports", "Beauty", "Toys", "Other"
];