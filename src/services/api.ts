import { products, brands, testimonials, blogs, communityPosts, brandPosts } from "@/data/mock";

// Simulate API delay
const delay = (ms: number) => new Promise(res => setTimeout(res, ms));

export const getProducts = async (filters?: { brandId?: string; category?: string }) => {
  await delay(300);
  let filteredProducts = products;
  if (filters?.brandId) {
    filteredProducts = filteredProducts.filter(p => p.brandId === filters.brandId);
  }
  if (filters?.category) {
    const formattedCategory = filters.category.replace(/-/g, ' ').toLowerCase();
    filteredProducts = filteredProducts.filter(p => p.category.toLowerCase() === formattedCategory);
  }
  return filteredProducts;
};

export const getProductById = async (id: number) => {
  await delay(300);
  const product = products.find(p => p.id === id);
  if (!product) throw new Error("Product not found");
  return product;
};

export const getBrands = async () => {
  await delay(300);
  return brands;
};

export const getBrandById = async (id: string) => {
  await delay(300);
  const brand = brands.find(b => b.id === id);
  if (!brand) throw new Error("Brand not found");
  return brand;
};

export const getTestimonials = async () => {
  await delay(300);
  return testimonials;
};

export const getBlogs = async () => {
  await delay(300);
  return blogs;
};

export const getBlogBySlug = async (slug: string) => {
  await delay(300);
  const blog = blogs.find(b => b.slug === slug);
  if (!blog) throw new Error("Blog post not found");
  return blog;
};

export const getCommunityPosts = async () => {
  await delay(300);
  return communityPosts;
};

export const getBrandPosts = async () => {
  await delay(300);
  return brandPosts;
};