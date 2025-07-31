import { Container } from "@mantine/core";
import { Header } from "../components/Header";
import { ProductCardList } from "../components/ProductCardList";
import "./App.css";

export default function App() {
  return (
    <>
      <Container size={1440}>
        <Header />
        <ProductCardList />
      </Container>
    </>
  );
}
