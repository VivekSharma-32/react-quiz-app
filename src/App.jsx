import { lazy, Suspense } from "react";
import { BrowserRouter, Routes, Route } from "react-router-dom";
import Quiz from "./pages/Quiz";
import Home from "./pages/Home";
import Leaderboard from "./pages/Leaderboard";
import QuizProivder from "./context/QuizContext";
const Result = lazy(() => import("./pages/Result"));

function App() {
  return (
    <QuizProivder>
      <BrowserRouter>
        <Suspense fallback={<h2 className="text-center mt-5">Loading...</h2>}>
          <Routes>
            <Route path="/" element={<Home />} />
            <Route path="/quiz" element={<Quiz />} />
            <Route path="/leaderboard" element={<Leaderboard />} />
            <Route path="/result" element={<Result />} />
          </Routes>
        </Suspense>
      </BrowserRouter>
    </QuizProivder>
  );
}

export default App;
