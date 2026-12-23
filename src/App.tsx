import StoreProvider from "@/store/provider";
import { AppRouter } from "@/routes/AppRouter";

export default function App() {
  return (
    <StoreProvider>
      <AppRouter />
    </StoreProvider>
  );
}
