import Timer from "../components/Timer";
import Progressbar from "../components/Progressbar";
import QuestionCard from "../components/QuestionCard";
import { useState, useContext, useEffect } from "react";
import { useNavigate } from "react-router-dom";
import { QuizContext } from "../context/QuizContext";
import useTimer from "../hooks/useTimer";

const Quiz = () => {
  const { state, dispatch } = useContext(QuizContext);
  const { time, reset } = useTimer(15);
  const { index, questions } = state;
  const navigate = useNavigate();

  if (!questions || questions.length === 0) {
    return <h1 className="text-center mt-5">Loading...</h1>;
  }

  if (index >= questions.length) {
    dispatch({ type: "FINISH" });
    navigate("/result");
    return null;
  }

  const current = questions[index];

  const handleSelect = (option) => {
    dispatch({ type: "ANSWER", payload: option === current.answer });
    reset();
  };

  useEffect(() => {
    if (time === 0) {
      dispatch({ type: "ANSWER", payload: false });
      reset();
    }
  }, [time]);
  return (
    <div className="container mt-4">
      <Timer time={time} />
      <Progressbar current={index} total={questions.length} />
      <QuestionCard
        questions={current.question}
        options={current.options}
        onSelect={handleSelect}
      />
    </div>
  );
};

export default Quiz;
