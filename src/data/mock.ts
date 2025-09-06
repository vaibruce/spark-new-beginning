import smartphoneImg from "@/assets/smartphone.jpg";
import headphonesImg from "@/assets/headphones.jpg";
import skincareImg from "@/assets/skincare.jpg";
import fitnessImg from "@/assets/fitness.jpg";

export const brands = [
  { 
    id: "technova", 
    name: "TechNova", 
    logo: "/brands/technova.svg", 
    banner: "/brands/technova-banner.jpg", 
    description: "Cutting-edge electronics and gadgets that redefine the future of technology.", 
    followers: "1.2M",
    about: "TechNova is a pioneer in consumer electronics, known for its sleek designs and powerful performance. From high-resolution monitors to smart wearables, every product is crafted with the user experience in mind.",
    specialties: ["4K Displays", "Wearable Tech", "Smart Accessories"],
    founded: 2015,
    location: "Cupertino, CA",
    rating: 4.9,
    website: "#"
  },
  { 
    id: "aurabeauty", 
    name: "AuraBeauty", 
    logo: "/brands/aurabeauty.svg", 
    banner: "/brands/aurabeauty-banner.jpg", 
    description: "Organic and cruelty-free skincare for a natural, radiant glow.", 
    followers: "850K",
    about: "AuraBeauty believes in the power of nature. Our products are made with ethically sourced, organic ingredients to bring out your natural radiance. We are 100% cruelty-free and committed to sustainability.",
    specialties: ["Organic Skincare", "Cruelty-Free", "Natural Ingredients"],
    founded: 2018,
    location: "Los Angeles, CA",
    rating: 4.8,
    website: "#"
  },
  { 
    id: "fitlife", 
    name: "FitLife", 
    logo: "/brands/fitlife.svg", 
    banner: "/brands/fitlife-banner.jpg", 
    description: "Premium fitness gear and apparel to elevate your workout.", 
    followers: "980K",
    about: "FitLife is dedicated to helping you achieve your fitness goals. We design high-performance activewear and equipment that combines functionality with style, empowering you on your wellness journey.",
    specialties: ["Activewear", "Yoga Gear", "Fitness Tech"],
    founded: 2017,
    location: "Portland, OR",
    rating: 4.7,
    website: "#"
  },
  { 
    id: "homesphere", 
    name: "HomeSphere", 
    logo: "/brands/homesphere.svg", 
    banner: "/brands/homesphere-banner.jpg", 
    description: "Innovative solutions for modern, smart, and comfortable living.", 
    followers: "640K",
    about: "HomeSphere is reimagining modern living. Our smart home devices and stylish decor are designed to create a more comfortable, efficient, and beautiful home environment for you and your family.",
    specialties: ["Smart Home", "Modern Decor", "Home Automation"],
    founded: 2019,
    location: "New York, NY",
    rating: 4.6,
    website: "#"
  },
  { 
    id: "soundwave", 
    name: "SoundWave", 
    logo: "/brands/soundwave.svg", 
    banner: "/brands/soundwave-banner.jpg", 
    description: "High-fidelity audio equipment for an immersive sound experience.", 
    followers: "710K",
    about: "Premium audio equipment designed for the modern lifestyle. SoundWave creates innovative headphones and speakers that blend cutting-edge technology with sleek design for an immersive listening experience.",
    specialties: ["Audio Equipment", "Wireless Technology", "Premium Design"],
    founded: 2016,
    location: "San Francisco, CA",
    rating: 4.8,
    website: "#"
  },
  { 
    id: "style-stitch", 
    name: "StyleStitch", 
    logo: "/brands/stylestitch.svg", 
    banner: "/brands/stylestitch-banner.jpg", 
    description: "Modern and sustainable fashion that doesn't compromise on style.", 
    followers: "530K",
    about: "StyleStitch offers contemporary fashion with a conscience. We focus on sustainable materials and ethical manufacturing to create timeless pieces that you can feel good about wearing.",
    specialties: ["Sustainable Fashion", "Ethical Manufacturing", "Modern Apparel"],
    founded: 2020,
    location: "Austin, TX",
    rating: 4.7,
    website: "#"
  },
];

export const products = [
  { 
    id: 1, 
    brandId: "technova", 
    name: "NovaView 4K Monitor", 
    image: smartphoneImg, 
    creditCost: 4500, 
    category: "Electronics",
    rating: 4.9,
    reviewsCount: 1340,
    description: "Experience breathtaking clarity and vibrant colors with the NovaView 4K Monitor. Its 27-inch IPS panel delivers stunning visuals, perfect for creative professionals and entertainment enthusiasts alike. With ultra-thin bezels and a sleek, modern design, it elevates any workspace.",
    details: [
      "27-inch 4K UHD (3840 x 2160) IPS display",
      "99% sRGB & 95% DCI-P3 color gamut",
      "HDR10 compatible for enhanced contrast",
      "USB-C connectivity with 65W power delivery",
      "Ergonomic stand with tilt, swivel, and height adjustment"
    ],
    longDescription: `
      <h4 class="text-xl font-poppins font-bold mb-2 text-foreground">Unleash Your Creativity</h4>
      <p class="mb-4 text-muted-foreground">The NovaView 4K Monitor is more than just a screen; it's a canvas for your imagination. With a stunning 3840 x 2160 resolution, every detail comes to life, from intricate design work to high-action gaming. The IPS panel ensures color accuracy and wide viewing angles, so your work looks perfect from any perspective.</p>
      <h4 class="text-xl font-poppins font-bold mb-2 text-foreground">Seamless Connectivity</h4>
      <p class="mb-4 text-muted-foreground">Simplify your workspace with a single USB-C cable that transmits data, video, and up to 65W of power to your laptop. No more clutter, just pure productivity. Multiple HDMI and DisplayPort inputs offer versatile connectivity for all your devices.</p>
      <img src="/brands/technova-banner.jpg" alt="Monitor in a workspace" class="rounded-lg my-6" />
      <h4 class="text-xl font-poppins font-bold mb-2 text-foreground">Designed for Comfort</h4>
      <p class="text-muted-foreground">Long hours are no match for the NovaView's ergonomic design. Adjust the height, tilt, and swivel to find your perfect viewing position and reduce strain. The flicker-free technology and blue light filter protect your eyes during extended use.</p>
    `,
    stock: 500,
    totalStock: 1345
  },
  { 
    id: 2, 
    brandId: "technova", 
    name: "QuantumCharge Power Bank", 
    image: headphonesImg, 
    creditCost: 1200, 
    category: "Accessories",
    rating: 4.8,
    reviewsCount: 2500,
    description: "Stay powered up on the go with the QuantumCharge Power Bank. With a 20,000mAh capacity and fast-charging capabilities, it's the perfect companion for all your devices.",
    details: [
      "20,000mAh capacity",
      "PD 3.0 and Quick Charge 4.0 support",
      "Dual USB-A and single USB-C port",
      "Compact and lightweight design"
    ],
    stock: 50,
    totalStock: 2550
  },
  { 
    id: 3, 
    brandId: "technova", 
    name: "Galaxy Smart Watch 5", 
    image: smartphoneImg, 
    creditCost: 3500, 
    category: "Wearables",
    rating: 4.9,
    reviewsCount: 4200,
    description: "Track your fitness, stay connected, and elevate your style with the Galaxy Smart Watch 5. Featuring advanced health monitoring and a vibrant AMOLED display.",
    details: [
      "Advanced sleep and fitness tracking",
      "BioActive Sensor for health monitoring",
      "Durable Sapphire Crystal Glass",
      "Up to 40 hours of battery life"
    ],
    stock: 10,
    totalStock: 4210
  },
  { 
    id: 4, 
    brandId: "aurabeauty", 
    name: "Glow-Up Vitamin C Serum", 
    image: skincareImg, 
    creditCost: 800, 
    category: "Skincare",
    rating: 4.8,
    reviewsCount: 5100,
    description: "Brighten and rejuvenate your skin with our powerful Glow-Up Vitamin C Serum. Formulated with natural antioxidants to protect against environmental stressors and reduce signs of aging.",
    details: [
      "15% Vitamin C complex",
      "Contains Hyaluronic Acid and Vitamin E",
      "Cruelty-free and vegan formula",
      "Suitable for all skin types"
    ],
    longDescription: `
      <h4 class="text-xl font-poppins font-bold mb-2 text-foreground">Unlock Your Natural Radiance</h4>
      <p class="mb-4 text-muted-foreground">AuraBeauty's Glow-Up Vitamin C Serum is your secret weapon for a brighter, more youthful complexion. Our potent, stable formula sinks deep into the skin to fight free radicals, boost collagen production, and fade dark spots. Wake up to skin that feels firmer, smoother, and visibly more radiant.</p>
      <img src="/brands/aurabeauty-banner.jpg" alt="Skincare product in a natural setting" class="rounded-lg my-6" />
      <h4 class="text-xl font-poppins font-bold mb-2 text-foreground">Pure Ingredients, Powerful Results</h4>
      <p class="mb-4 text-muted-foreground">We believe in clean beauty. That's why our serum is formulated without parabens, sulfates, or artificial fragrances. Enriched with hydrating Hyaluronic Acid and nourishing Vitamin E, it's a gentle yet effective treatment for all skin types. Embrace the glow of healthy skin, naturally.</p>
    `,
    stock: 15,
    totalStock: 5115
  },
  { 
    id: 5, 
    brandId: "aurabeauty", 
    name: "HydraBoost Moisturizer", 
    image: skincareImg, 
    creditCost: 950, 
    category: "Skincare",
    rating: 4.7,
    reviewsCount: 3800,
    description: "Quench your skin's thirst with the HydraBoost Moisturizer. This lightweight, non-greasy formula provides long-lasting hydration for a soft, supple complexion.",
    details: [
      "Infused with botanical extracts",
      "Provides 24-hour hydration",
      "Free from parabens and sulfates",
      "Dermatologist-tested"
    ],
    stock: 8,
    totalStock: 3808
  },
  { 
    id: 6, 
    brandId: "fitlife", 
    name: "FlexFit Yoga Mat", 
    image: fitnessImg, 
    creditCost: 500, 
    category: "Fitness",
    rating: 4.9,
    reviewsCount: 6200,
    description: "Find your flow with the FlexFit Yoga Mat. Its non-slip surface and extra cushioning provide the stability and comfort you need for any pose.",
    details: [
      "Eco-friendly, TPE material",
      "6mm thick for superior comfort",
      "Non-slip texture on both sides",
      "Includes a carrying strap"
    ],
    longDescription: `
      <h4 class="text-xl font-poppins font-bold mb-2 text-foreground">The Foundation for Your Practice</h4>
      <p class="mb-4 text-muted-foreground">Whether you're a seasoned yogi or just beginning your journey, the FlexFit Yoga Mat provides the perfect balance of comfort and stability. Made from eco-friendly TPE material, it's free from harmful chemicals and gentle on your skin and the planet.</p>
      <img src="/brands/fitlife-banner.jpg" alt="Yoga mat in a studio" class="rounded-lg my-6" />
      <h4 class="text-xl font-poppins font-bold mb-2 text-foreground">Grip That Inspires Confidence</h4>
      <p class="mb-4 text-muted-foreground">The dual-sided, non-slip texture ensures a secure grip on any surface, giving you the confidence to hold your poses longer and transition smoothly. At 6mm thick, it provides ample cushioning for your joints without sacrificing the connection to the floor.</p>
    `,
    stock: 20,
    totalStock: 6220
  },
  { 
    id: 7, 
    brandId: "soundwave", 
    name: "AcousticPro Headphones", 
    image: headphonesImg, 
    creditCost: 2800, 
    category: "Audio",
    rating: 4.8,
    reviewsCount: 3300,
    description: "Immerse yourself in pure sound with the AcousticPro Headphones. Featuring industry-leading noise cancellation and high-resolution audio for an unparalleled listening experience.",
    details: [
      "Active Noise Cancellation (ANC)",
      "Up to 30 hours of playtime",
      "Comfortable over-ear design",
      "Built-in microphone for clear calls"
    ],
    longDescription: `
      <h4 class="text-xl font-poppins font-bold mb-2 text-foreground">Your Personal Sound Oasis</h4>
      <p class="mb-4 text-muted-foreground">Escape the noise and dive into a world of pure, uninterrupted audio with the AcousticPro Headphones. Our industry-leading Active Noise Cancellation (ANC) technology intelligently adapts to your environment, silencing distractions so you can focus on what matters most—your music, podcasts, or calls.</p>
      <img src="/brands/soundwave-banner.jpg" alt="Headphones in use" class="rounded-lg my-6" />
      <h4 class="text-xl font-poppins font-bold mb-2 text-foreground">All-Day Comfort, All-Day Power</h4>
      <p class="mb-4 text-muted-foreground">Designed for extended wear, the AcousticPro features plush, breathable earcups and a lightweight, ergonomic frame. With up to 30 hours of playtime on a single charge, your soundtrack never has to stop. And when you're in a hurry, a quick 10-minute charge gives you 5 hours of listening time.</p>
    `,
    stock: 3,
    totalStock: 3303
  },
  { 
    id: 8, 
    brandId: "homesphere", 
    name: "SmartHome Hub", 
    image: smartphoneImg, 
    creditCost: 2200, 
    category: "Home",
    rating: 4.7,
    reviewsCount: 1900,
    description: "Unify your smart home with the SmartHome Hub. Control lights, thermostats, locks, and more from a single, intuitive app.",
    details: [
      "Compatible with Zigbee, Z-Wave, and Wi-Fi",
      "Voice control with Alexa and Google Assistant",
      "Easy setup and automation",
      "Sleek and minimalist design"
    ],
    stock: 7,
    totalStock: 1907
  },
  { 
    id: 9, 
    brandId: "style-stitch", 
    name: "Eco-Denim Jacket", 
    image: fitnessImg, 
    creditCost: 1800, 
    category: "Fashion",
    rating: 4.8,
    reviewsCount: 1500,
    description: "A timeless classic, reimagined. The Eco-Denim Jacket is made from 100% organic cotton for a comfortable fit that's kind to the planet.",
    details: [
      "Made from 100% organic cotton",
      "Classic fit with modern details",
      "Ethically manufactured",
      "Durable and built to last"
    ],
    stock: 12,
    totalStock: 1512
  }
];

export const blogs = [
  {
    id: 1,
    slug: "top-5-tech-gadgets-to-claim",
    title: "Top 5 Tech Gadgets You Need to Claim This Summer",
    author: "Alex Johnson",
    date: "July 26, 2024",
    image: "/brands/technova-banner.jpg",
    category: "Article",
    excerpt: "From smartwatches to 4K monitors, discover the must-have tech gadgets available on FreeBee right now.",
    content: `
      <p>Summer is here, and so are the hottest tech drops on FreeBee! If you're a tech enthusiast, you won't want to miss out on these amazing products. Here are our top 5 picks you should claim before they're gone.</p>
      <h3>1. The NovaView 4K Monitor</h3>
      <p>A game-changer for creatives and professionals. The stunning 4K resolution and color accuracy make it perfect for everything from video editing to gaming.</p>
      <h3>2. Galaxy Smart Watch 5</h3>
      <p>Track your summer workouts, stay connected on the go, and look stylish while doing it. The Galaxy Smart Watch 5 is the ultimate wearable companion.</p>
      <p>...</p>
    `
  },
  {
    id: 2,
    slug: "skincare-secrets-with-aurabeauty",
    title: "Unlock Your Summer Glow: Skincare Secrets with AuraBeauty",
    author: "Priya Patel",
    date: "July 24, 2024",
    image: "/brands/aurabeauty-banner.jpg",
    category: "Article",
    excerpt: "Learn how to get radiant, healthy skin this summer with top products from AuraBeauty.",
    content: `
      <p>Summer sun can be harsh on your skin, but with the right products, you can maintain a healthy, radiant glow. AuraBeauty, known for its organic and cruelty-free skincare, has everything you need.</p>
      <h3>The Power of Vitamin C</h3>
      <p>Start your day with the <strong>Glow-Up Vitamin C Serum</strong>. It protects your skin from environmental damage, brightens your complexion, and boosts collagen. It's a must-have for any summer skincare routine.</p>
      <p>...</p>
    `
  },
  {
    id: 3,
    slug: "how-to-write-a-great-review",
    title: "How to Write a Great Review and Earn More Credits",
    author: "Maria Garcia",
    date: "July 22, 2024",
    image: "/brands/fitlife-banner.jpg",
    category: "Tips & Tricks",
    excerpt: "Your honest reviews are the heart of FreeBee. Here are our top tips for writing reviews that are helpful, authentic, and earn you the most credits.",
    content: `
      <p>Writing a great review not only helps other members of the community but also helps you earn more credits for your next claim. So, what makes a review stand out? Here are a few tips:</p>
      <ul>
        <li><strong>Be specific:</strong> Instead of saying "I liked it," explain what you liked. Was it the color, the performance, the packaging?</li>
        <li><strong>Include photos or videos:</strong> A picture is worth a thousand words! Show the product in action.</li>
        <li><strong>Talk about your experience:</strong> How did the product fit into your life? Did it solve a problem for you?</li>
      </ul>
      <p>...</p>
    `
  },
  {
    id: 4,
    slug: "how-i-built-my-home-office-with-freebee",
    title: "How I Built My Dream Home Office for Free with FreeBee",
    author: "Sarah Chen",
    date: "July 20, 2024",
    image: "/brands/technova-banner.jpg",
    category: "Success Story",
    excerpt: "I never thought I could afford a high-end setup, but thanks to FreeBee, my home office is now my favorite room in the house. Here's how I did it.",
    content: `
      <p>I've been working from home for over two years, and my setup was... less than ideal. A wobbly desk, an old monitor, and a dining chair were my daily companions. I dreamed of a proper home office but couldn't justify the cost. Then I found FreeBee.</p>
      <p>My first claim was the <strong>NovaView 4K Monitor</strong> from TechNova. The difference was night and day. The clarity and screen real estate boosted my productivity immediately. After writing my review, I had enough credits to claim an ergonomic chair and a sleek desk from HomeSphere. It's amazing what a few honest reviews can turn into!</p>
    `
  },
  {
    id: 5,
    slug: "my-fitness-journey-powered-by-fitlife",
    title: "My Fitness Journey Powered by Free Products from FitLife",
    author: "Marcus Johnson",
    date: "July 18, 2024",
    image: "/brands/fitlife-banner.jpg",
    category: "Success Story",
    excerpt: "From yoga mats to smart scales, FreeBee helped me get all the gear I needed to kickstart my health journey without spending a dime.",
    content: `
      <p>Getting back into fitness can be intimidating, especially with the cost of gear. FreeBee completely removed that barrier for me. I started by claiming the <strong>FlexFit Yoga Mat</strong> from FitLife. It was such high quality that it motivated me to practice every day.</p>
      <p>Soon after, I claimed their smart scale and resistance bands. Having the right tools made all the difference. I'm now healthier and more active than ever, and it all started with a single free product. Thank you, FreeBee and FitLife!</p>
    `
  }
];

export const testimonials = [
  {
    id: 1,
    name: "Sarah Chen",
    role: "Verified Reviewer",
    rating: 5,
    content: "FreeBee is amazing! I've gotten over $800 worth of free products in just 2 months. The quality is incredible and the process is so simple.",
    avatar: "sarah-chen",
    productsReviewed: 12
  },
  {
    id: 2,
    name: "Marcus Johnson",
    role: "Tech Enthusiast",
    rating: 5,
    content: "As a tech reviewer, FreeBee gives me access to the latest gadgets before they hit the market. The community is fantastic and genuine.",
    avatar: "marcus-johnson",
    productsReviewed: 28
  },
  {
    id: 3,
    name: "Emily Rodriguez",
    role: "Beauty Blogger",
    rating: 5,
    content: "I love discovering new beauty products through FreeBee. Every product I've received has been authentic and high-quality. Totally recommend!",
    avatar: "emily-rodriguez",
    productsReviewed: 35
  },
  {
    id: 4,
    name: "David Lee",
    role: "Gadget Guru",
    rating: 5,
    content: "The variety of electronics is top-notch. I've tested everything from headphones to smart hubs, and the quality is consistently great. The credit system is fair and rewarding.",
    avatar: "david-lee",
    productsReviewed: 41
  },
  {
    id: 5,
    name: "Jessica Williams",
    role: "Home Decorator",
    rating: 4,
    content: "Found some unique pieces for my home on FreeBee. While some items go fast, the selection is updated frequently. A great way to try new styles without the commitment.",
    avatar: "jessica-williams",
    productsReviewed: 8
  },
  {
    id: 6,
    name: "Tom Brown",
    role: "Fitness Pro",
    rating: 5,
    content: "FitLife products on FreeBee are legit. I've equipped my home gym with high-quality gear just by writing reviews. It's a fantastic platform for fitness lovers.",
    avatar: "tom-brown",
    productsReviewed: 19
  }
];

export const communityPosts = [
  {
    id: 'post-1',
    author: {
      name: "Sarah J.",
      username: "sarah_j",
      avatar: "sarah_j",
    },
    time: "2 hours ago",
    title: "Unboxing the new SoundWave Pro headphones!",
    content: "Just got these in the mail and I'm blown away by the sound quality. The noise cancellation is next level. Has anyone else tried them?",
    initialLikes: 128,
    comments: [
        { id: 'comment-1-1', author: { name: 'Mike P.', username: 'mike_p' }, text: 'I got them last week, they are incredible!' },
        { id: 'comment-1-2', author: { name: 'Alex Doe', username: 'alexdoe' }, text: 'Thinking of claiming these. Thanks for the review!' }
    ],
    tags: ["audio", "review", "unboxing"],
  },
  {
    id: 'post-2',
    author: {
      name: "Mike P.",
      username: "mike_p",
      avatar: "mike_p",
    },
    time: "5 hours ago",
    title: "My honest thoughts on the FitLife Smart Scale",
    content: "Been using this for a week. The app integration is seamless and it tracks so much more than just weight. A must-have for fitness enthusiasts!",
    initialLikes: 95,
    comments: [],
    tags: ["fitness", "tech", "health"],
  },
  {
    id: 'post-3',
    author: {
      name: "Chloe B.",
      username: "chloe_b",
      avatar: "chloe_b",
    },
    time: "1 day ago",
    title: "AuraBeauty's new serum is a game changer!",
    content: "My skin has never felt so soft. I was skeptical at first, but this stuff really works. Highly recommend for anyone with sensitive skin.",
    initialLikes: 256,
    comments: [
        { id: 'comment-3-1', author: { name: 'Sarah J.', username: 'sarah_j' }, text: 'Ooh I need to try this! Looks amazing.' },
    ],
    tags: ["beauty", "skincare"],
  },
];

export const brandPosts = [
  {
    id: 'brand-post-1',
    brandId: 'technova',
    title: 'A Sneak Peek at the NovaView Pro!',
    content: 'Get ready for the next level of visual fidelity. Our upcoming NovaView Pro monitor features a mini-LED panel with over 1000 dimming zones, bringing unparalleled contrast and brightness to your desktop. Coming this fall!',
    date: 'July 28, 2024',
    image: '/brands/technova-banner.jpg',
  },
  {
    id: 'brand-post-2',
    brandId: 'aurabeauty',
    title: 'Your Reviews are Making a Difference!',
    content: "Thanks to your amazing feedback on our Glow-Up Vitamin C Serum, we've started developing a new, even more potent formula with added antioxidants. Your voices help shape the future of AuraBeauty. Keep the reviews coming!",
    date: 'July 27, 2024',
    image: '/brands/aurabeauty-banner.jpg',
  },
  {
    id: 'brand-post-3',
    brandId: 'fitlife',
    title: 'New Activewear Collection Dropping Next Week',
    content: "Our new line of sustainable activewear, made from recycled materials, is almost here. Expect the same great performance and style, but with a smaller environmental footprint. Get ready to upgrade your workout wardrobe!",
    date: 'July 26, 2024',
    image: '/brands/fitlife-banner.jpg',
  },
];