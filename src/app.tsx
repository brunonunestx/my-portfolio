import { AchievementsProvider, Header, Footer } from "./components";
import { Terminal } from "./components/terminal";
import Home from "./pages/home";

function App() {
  return (
    <AchievementsProvider>
      <div className="bg-slate-950 min-h-screen">
        <Header />
        <Home />
        <Footer />
      </div>
      <Terminal />
    </AchievementsProvider>
  );
}

export default App;
