import { Group, Badge, Text, Box } from "@mantine/core";
import { CartPopup } from "./CartPopup";

export function Header() {
  return (
    <Box
      component="header"
      px="md"
      py="sm"
      style={{
        display: "flex",
        position: "fixed",
        width: "100%",
        top: 0,
        left: "50%",
        transform: "translateX(-50%)",
        height: 60,
        justifyContent: "center",
        alignItems: "center",
        background: "#fff",
        borderBottom: "1px solid #eee",
        zIndex: 100,
      }}
    >
      <Group
        justify={"space-between"}
        px={20}
        style={{
          width: 1440,
        }}
      >
        <Group>
          <Text size="lg" fw={600} fz={22}>
            Vegetable
          </Text>
          <Badge variant="filled" w={80} h={33} fw={500} fz={20}>
            SHOP
          </Badge>
        </Group>
        <CartPopup />
      </Group>
    </Box>
  );
}
