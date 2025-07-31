import { Button, Group, Text } from "@mantine/core";
import { IconMinus, IconPlus } from "@tabler/icons-react";

type Props = {
  value: number;
  onChange: (value: number) => void;
  min?: number;
};

export const Stepper = ({ value, onChange, min = 1 }: Props) => {
  const handleDecrement = () => {
    if (value > min) {
      onChange(value - 1);
    }
  };

  const handleIncrement = () => {
    onChange(value + 1);
  };

  return (
    <Group h={30}>
      <Button
        variant="light"
        color="black"
        radius="md"
        onClick={handleDecrement}
        p={5}
        data-testid="minus-btn"
        style={{ width: 30, height: 30 }}
      >
        <IconMinus size={16} />
      </Button>

      <Text size="md" fw={500}>
        {value}
      </Text>

      <Button
        variant="light"
        color="black"
        radius="md"
        onClick={handleIncrement}
        p={5}
        data-testid="plus-btn"
        style={{ width: 30, height: 30 }}
      >
        <IconPlus size={16} />
      </Button>
    </Group>
  );
};
