export const fetchProducts = () => {
  return new Promise((resolve, reject) => {
    setTimeout(async () => {
      try {
        const res = await fetch("https://dummyjson.com/products");
        const data = await res.json();
        resolve(data.products);
      } catch (error) {
           console.error(error);
           reject("Failed to fetch products");
        }

    }, 1000);
  });
};
