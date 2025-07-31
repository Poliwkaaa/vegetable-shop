import { Box } from "@mantine/core";
import loadIcon from "../assets/load.svg";

function ProductCardLoad() {
  return (
    <Box
      style={{
        background: "#fff",
        borderRadius: 24,
        boxShadow: "0 2px 8px 0 #f0f2f8",
        overflow: "hidden",
        height: 412,
        width: 300,
        position: "relative",
      }}
    >
      <Box
        style={{
          background: "#f5f7fa",
          borderRadius: 12,
          height: 276,
          margin: 16,
          position: "relative",
        }}
      >
        <Box
          style={{
            position: "absolute",
            top: "50%",
            left: "50%",
            transform: "translate(-50%, -50%)",
            color: "#d3d7df",
          }}
        >
          <img src={loadIcon} alt="loading" width={32} height={32} />
        </Box>
      </Box>
    </Box>
  );
}
export default ProductCardLoad;
