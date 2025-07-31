import { Card, Image, Text, Group, Button } from "@mantine/core";
import { IconShoppingCart, IconCheck } from "@tabler/icons-react";
import { useEffect, useState } from "react";
import { useCart } from "../context/CartContext";
import { Stepper } from "./Stepper";

export interface ProductProps {
  id: number;
  image: string;
  name: string;
  weight?: string;
  price: number;
}

export function ProductCard({ image, name, price, id }: ProductProps) {
  const [title, weight] = name.split(" - ");
  const [count, setCount] = useState(1);
  const [isAdded, setIsAdded] = useState(false);
  const { addToCart } = useCart();

  useEffect(() => {
    setIsAdded(false);
  }, [count]);

  const handleAddToCart = () => {
    addToCart({ id, name, price, image, weight }, count);
    setIsAdded(true);
  };

  return (
    <Card
      padding="md"
      radius={24}
      w={300}
      h={414}
      mb={0}
      onMouseEnter={(e) => {
        e.currentTarget.style.boxShadow =
          "0 2px 8px 0 rgba(33, 37, 41, 0.08), 0 1px 2px 0 rgba(33, 37, 41, 0.1)";
      }}
      onMouseLeave={(e) => {
        e.currentTarget.style.boxShadow = "none";
      }}
      style={{
        transition: "all 0.4s",
      }}
    >
      <Image src={image} h={276} w={276} alt={title} fit="contain" />
      <Group h={30} wrap="nowrap" justify="space-between">
        <Text fw={600} fz={18}>
          {title}
          <Text span c="dimmed" size="sm" ml={12}>
            {weight}
          </Text>
        </Text>
        <Stepper value={count} onChange={setCount} min={1} />
      </Group>
      <Group mt="xs" align="center" wrap="nowrap">
        <Text w={55} ta="center" fw={600} fz={20} mt={18}>
          $ {price}
        </Text>
        <Button
          w={204}
          mt="sm"
          variant="light"
          size="md"
          onClick={handleAddToCart}
          disabled={isAdded ? true : false}
        >
          {isAdded ? (
            <>
              <IconCheck></IconCheck>
              <Text fw={600} fz={17} mr={10}>
                Added
              </Text>
            </>
          ) : (
            <>
              <Text fw={600} fz={17} mr={10}>
                Add to cart
              </Text>
              <IconShoppingCart size={20} color="green" stroke={1.5} />
            </>
          )}
        </Button>
      </Group>
    </Card>
  );
}
