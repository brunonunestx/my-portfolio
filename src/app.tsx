import { Header, Footer } from "./components";
import Home from "./pages/home";

function App() {
  return (
    <div className="bg-slate-950 min-h-screen">
      <Header />
      <Home />
      <Footer />
    </div>
  );
}

export default App;
