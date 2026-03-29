import PetNamesLanding from "./components/PetNamesLanding";
import { ErrorBoundary } from "./components/ErrorBoundary";
import "./App.css";

function App() {
  return (
    <ErrorBoundary>
      <PetNamesLanding />
    </ErrorBoundary>
  );
}

export default App;
