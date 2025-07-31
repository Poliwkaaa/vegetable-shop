import { IconShoppingCart } from "@tabler/icons-react";
import {
  Badge,
  Button,
  Group,
  Image,
  Popover,
  Stack,
  Text,
} from "@mantine/core";
import { useCart } from "../context/CartContext";
import EmptyCart from "../assets/cart-empty.svg";
import { Stepper } from "./Stepper";
import { useState } from "react";

export const CartPopup = () => {
  const { cart, getCartCount, getCartTotal, updateCartCount } = useCart();
  const [open, setOpen] = useState(false);

  const total = getCartTotal();
  const cartCount = getCartCount();

  return (
    <Popover opened={open} onChange={setOpen} position="bottom-end" shadow="md">
      <Popover.Target>
        <Button
          radius="md"
          w={cart.length === 0 ? 144 : 174}
          h={44}
          fw={600}
          fz={16}
          onClick={() => setOpen((o) => !o)}
          style={{ transition: "all 0.5s ease" }}
        >
          {cart.length === 0 ? null : (
            <Badge size="md" bg="white" c="black" mr={5} circle>
              {cartCount}
            </Badge>
          )}
          Cart
          <IconShoppingCart
            size={20}
            color="white"
            style={{ marginLeft: 10 }}
          />
        </Button>
      </Popover.Target>

      <Popover.Dropdown mih={226} mt={10}>
        {cart.length === 0 ? (
          <Stack w={226} mt={25} align="center">
            <img src={EmptyCart} alt="empty cart" width={120} height={108} />
            <Text c="gray">You cart is empty!</Text>
          </Stack>
        ) : (
          <Stack w={440} p={10}>
            {cart.map((item, idx) => {
              const [title, weight] = item.name.split(" - ");
              const isLast = idx === cart.length - 1;
              return (
                <Group key={item.id} h={80} align="center">
                  <Image
                    src={item.image}
                    h={64}
                    w={64}
                    alt={title}
                    fit="contain"
                    display="block"
                  />
                  <Stack
                    gap={0}
                    w={320}
                    justify="center"
                    h={80}
                    style={{
                      borderBottom: isLast ? "none" : "1px solid #dee2e6",
                    }}
                  >
                    <Group wrap="nowrap" justify="space-between">
                      <Text fw={600} fz={18}>
                        {title}
                        <Text span c="dimmed" size="sm" ml={12}>
                          {weight}
                        </Text>
                      </Text>
                    </Group>
                    <Group
                      w="100%"
                      h={30}
                      justify="space-between"
                      align="flex-start"
                      gap={0}
                    >
                      <Text w={55} ta="center" fw={600} fz={20}>
                        $ {item.price}
                      </Text>
                      <Stepper
                        value={item.count}
                        onChange={(count) => updateCartCount(item.id, count)}
                        min={1}
                      />
                    </Group>
                  </Stack>
                </Group>
              );
            })}
            <Group
              justify="space-between"
              pt={10}
              style={{ borderTop: "1px solid #dee2e6" }}
            >
              <Text fw={600} fz={16}>
                Total
              </Text>
              <Text fw={600} fz={16}>
                $ {total}
              </Text>
            </Group>
          </Stack>
        )}
      </Popover.Dropdown>
    </Popover>
  );
};
