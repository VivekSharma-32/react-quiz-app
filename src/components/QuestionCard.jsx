import React from "react";

const QuestionCard = ({ questions, options, onSelect }) => {
  return (
    <div className="card shadow p-4">
      <h4 className="fw-semibold">{questions}</h4>
      <div className="mt-3">
        {options.map((option, i) => (
          <button
            key={i}
            className="btn btn-outline-primary w-100 mt-2"
            onClick={() => onSelect(option)}
          >
            {option}
          </button>
        ))}
      </div>
    </div>
  );
};

export default QuestionCard;
