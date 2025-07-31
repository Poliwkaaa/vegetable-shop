import { Box, SimpleGrid, Title } from "@mantine/core";
import { useEffect, useState } from "react";
import { ProductCard } from "./ProductCard";
import type { ProductProps } from "./ProductCard";
import ProductCardLoad from "./ProductCardLoad";

export function ProductCardList() {
  const [products, setProducts] = useState<ProductProps[]>([]);
  const [isLoading, setIsLoading] = useState(true);

  useEffect(() => {
    const getProducts = async () => {
      try {
        const response = await fetch(
          "https://res.cloudinary.com/sivadass/raw/upload/v1535817394/json/products.json"
        );
        const data = await response.json();
        setProducts(data);
      } catch (err) {
        console.log((err as Error).message);
      } finally {
        setIsLoading(false);
      }
    };

    getProducts();
  }, []);

  if (isLoading) {
    return (
      <Box pl={50} pr={50} data-testid="product-list-loading">
        <Title fz={32} fw={600} mb={50} mt={120}>
          Catalog
        </Title>
        <SimpleGrid cols={4} spacing={24}>
          {Array.from({ length: 8 }).map((_, i) => (
            <ProductCardLoad key={i} />
          ))}
        </SimpleGrid>
      </Box>
    );
  }

  return (
    <Box pl={50} pr={50} data-testid="product-list">
      <Title fz={32} fw={600} mb={50} mt={120}>
        Catalog
      </Title>
      <SimpleGrid cols={4} spacing={24} mt="md">
        {products.map((product) => (
          <ProductCard key={product.id} {...product} />
        ))}
      </SimpleGrid>
    </Box>
  );
}
