const PRODUCTS = [
  {
    id: "cat-kibbler",
    title: "Cat Kibbler",
    category: "food",
    price: 22.99,
    img: "./images/item-1.jpeg",
    desc: "Premium cat food, crafted with high-quality ingredients to nourish your feline’s health, energy, and happiness. Cats love the taste.",
  },
  {
    id: "hamster-cage",
    title: "Hamster Cage",
    category: "cage",
    price: 32.99,
    img: "./images/item-2.jpg",
    desc: "A generously sized hamster cage with multiple levels and accessories. Designed for active play, easy cleaning, and a stimulating environment.",
  },
  {
    id: "chew-bone",
    title: "Chew Bone",
    category: "toy",
    price: 9.99,
    img: "./images/item-3.jpeg",
    desc: "A durable dog chew toy made from tough, non-toxic material. It stands up to hours of chewing and helps keep teeth healthy.",
  },
  {
    id: "large-aquarium",
    title: "Large Aquarium Tank",
    category: "fish tank",
    price: 109.99,
    img: "./images/item-4.jpg",
    desc: "A spacious aquarium with crystal-clear glass and a sleek frame. Room enough for a planted tank and a lively school of fish.",
  },
  {
    id: "wire-pet-cage",
    title: "Wire Pet Cage",
    category: "cage",
    price: 34.99,
    img: "./images/item-5.jpeg",
    desc: "A durable wire cage with a pull-out tray, built for comfort, airflow, and easy cleaning.",
  },
  {
    id: "scratching-post",
    title: "Scratching Post",
    category: "toy",
    price: 39.99,
    img: "./images/item-6.jpeg",
    desc: "A sturdy cat scratching post for scratching, climbing, and stretching, so the sofa can retire from that job.",
  },
  {
    id: "medium-aquarium",
    title: "Medium Aquarium Tank",
    category: "fish tank",
    price: 49.99,
    img: "./images/item-7.png",
    desc: "A medium aquarium with a durable frame, a secure lid, and enough room for a small community tank.",
  },
  {
    id: "fish-flakes",
    title: "Fish Flakes",
    category: "food",
    price: 7.99,
    img: "./images/item-9.jpeg",
    desc: "Daily fish flakes with the nutrition that keeps colors bright and fins in good shape.",
  },
  {
    id: "dog-food",
    title: "Vitamin-packed Dog Food",
    category: "food",
    price: 26.99,
    img: "./images/item-8.jpeg",
    desc: "Dog food made with straightforward ingredients and the nutrients that support energy, a shiny coat, and everyday health.",
  },
  {
    id: "retractable-leash",
    title: "Retractable Leash",
    category: "leash",
    price: 14.99,
    img: "./images/item-10.jpeg",
    desc: "An adjustable leash with an ergonomic handle, a smooth brake, and a tangle-free cord for neighborhood walks.",
  },
  {
    id: "yarn-ball",
    title: "Yarn Ball",
    category: "toy",
    price: 12.99,
    img: "./images/item-11.jpeg",
    desc: "A bright, soft yarn ball that holds together through pounces, kicks, and the occasional trip under the couch.",
  },
];

const CATEGORIES = ["all", "food", "cage", "toy", "fish tank", "leash"];

function getProduct(id) {
  return PRODUCTS.find((product) => product.id === id);
}

function formatMoney(amount) {
  return `$${amount.toFixed(2)}`;
}
