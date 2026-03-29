import PetNamesLanding from "./components/PetNamesLanding";
import { ErrorBoundary } from "./components/ErrorBoundary";
import { MotionConfig } from "framer-motion";
import "./App.css";

function App() {
  return (
    <MotionConfig reducedMotion="user">
      <ErrorBoundary>
        <PetNamesLanding />
      </ErrorBoundary>
    </MotionConfig>
  );
}

export default App;
