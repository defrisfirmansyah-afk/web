const ebookData = [
    {
        id: 1,
        title: "Mastering React 18 & Three.js",
        category: "coding",
        price: 149000,
        image: "https://images.unsplash.com/photo-1633356122544-f134324a6cee?auto=format&fit=crop&q=80&w=400",
        badge: "Bestseller"
    },
    {
        id: 2,
        title: "Fullstack SEO Strategy 2024",
        category: "marketing",
        price: 199000,
        image: "https://images.unsplash.com/photo-1572044162444-ad60f128bde2?auto=format&fit=crop&q=80&w=400",
        badge: "New"
    },
    {
        id: 3,
        title: "UI/UX Design for SaaS Products",
        category: "design",
        price: 125000,
        image: "https://images.unsplash.com/photo-1586717791821-3f44a563eb4c?auto=format&fit=crop&q=80&w=400",
        badge: "Pro"
    },
    {
        id: 4,
        title: "Python for Data Science",
        category: "coding",
        price: 159000,
        image: "https://images.unsplash.com/photo-1526374965328-7f61d4dc18c5?auto=format&fit=crop&q=80&w=400",
        badge: "Hot"
    },
    {
        id: 5,
        title: "Copywriting that Sells",
        category: "marketing",
        price: 89000,
        image: "https://images.unsplash.com/photo-1455390582262-044cdead277a?auto=format&fit=crop&q=80&w=400",
        badge: ""
    },
    {
        id: 6,
        title: "System Design for Architects",
        category: "coding",
        price: 249000,
        image: "https://images.unsplash.com/photo-1508739773434-c26b3d09e071?auto=format&fit=crop&q=80&w=400",
        badge: "Exclusive"
    },
    // Adding more mock items to reach "ratusan" feel in simulation
    ...Array.from({ length: 42 }, (_, i) => ({
        id: i + 7,
        title: `Digital Mastery Volume ${i + 1}`,
        category: i % 3 === 0 ? 'coding' : (i % 3 === 1 ? 'marketing' : 'design'),
        price: 99000 + (Math.random() * 100000),
        image: `https://picsum.photos/seed/${i + 7}/400/600`,
        badge: i % 5 === 0 ? 'Trending' : ''
    }))
];
