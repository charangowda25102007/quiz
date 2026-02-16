import React, { useState, useEffect } from "react";
import { quizSet1, quizSet2 } from "./questions";

const App = () => {
  const quizSets = [quizSet1, quizSet2];

  const [setIndex, setSetIndex] = useState(0);
  const [questions, setQuestions] = useState(quizSets[0]);

  const [currentQ, setCurrentQ] = useState(0);
  const [score, setScore] = useState(0);

  const [timeLeft, setTimeLeft] = useState(10);
  const [showResult, setShowResult] = useState(false);

  const [selectedOption, setSelectedOption] = useState("");
  const [showAnswer, setShowAnswer] = useState(false);

  // ✅ Timer Logic
  useEffect(() => {
    if (showAnswer) return;

    if (timeLeft === 0) {
      nextQuestion();
    }

    const timer = setInterval(() => {
      setTimeLeft((prev) => prev - 1);
    }, 1000);

    return () => clearInterval(timer);
  }, [timeLeft, showAnswer]);

  // ✅ Answer Click
  const handleAnswer = (option) => {
    setSelectedOption(option);
    setShowAnswer(true);

    if (option === questions[currentQ].answer) {
      setScore(score + 1);
    }

    setTimeout(() => {
      nextQuestion();
    }, 2000);
  };

  // ✅ Next Question
  const nextQuestion = () => {
    setShowAnswer(false);
    setSelectedOption("");
    setTimeLeft(10);

    if (currentQ + 1 < questions.length) {
      setCurrentQ(currentQ + 1);
    } else {
      setShowResult(true);
    }
  };

  // ✅ Restart Quiz with New Set
  const restartQuiz = () => {
    const nextSet = (setIndex + 1) % quizSets.length;

    setSetIndex(nextSet);
    setQuestions(quizSets[nextSet]);

    setCurrentQ(0);
    setScore(0);
    setTimeLeft(10);
    setShowResult(false);
    setSelectedOption("");
    setShowAnswer(false);
  };

  return (
    // ✅ Background Image Wrapper
    <div
      style={{
        backgroundImage: "url('/neon-quiz-frame-for-decoration-on-the-wall-vector-46431934.png')",
        backgroundSize: "cover",
        backgroundPosition: "center",
        minHeight: "100vh",
        display: "flex",
        justifyContent: "center",
        alignItems: "center",
        padding: "20px",
      }}
    >
      <div
        style={{
          background: "rgba(255, 255, 255, 0.85)",
          padding: "30px",
          borderRadius: "20px",
          width: "450px",
          textAlign: "center",
          boxShadow: "0px 4px 20px rgba(0,0,0,0.4)",
        }}
      >
        <h1>📝 Online Quiz App</h1>

        {showResult ? (
          <div>
            <h2>🎉 Quiz Completed!</h2>
            <h3>
              Score: {score} / {questions.length}
            </h3>

            <button
              onClick={restartQuiz}
              style={{
                padding: "10px 20px",
                border: "none",
                borderRadius: "10px",
                background: "blue",
                color: "white",
                fontSize: "16px",
                cursor: "pointer",
              }}
            >
              Restart with New Questions
            </button>
          </div>
        ) : (
          <div>
            <h2>
              Question {currentQ + 1} / {questions.length}
            </h2>

            <h3>{questions[currentQ].question}</h3>

            <p style={{ fontWeight: "bold" }}>
              ⏳ Time Left: {timeLeft}s
            </p>

            {questions[currentQ].options.map((option, index) => {
              let bgColor = "#f1f1f1";

              if (showAnswer && option === questions[currentQ].answer) {
                bgColor = "green";
              }

              if (
                showAnswer &&
                option === selectedOption &&
                option !== questions[currentQ].answer
              ) {
                bgColor = "red";
              }

              return (
                <button
                  key={index}
                  onClick={() => handleAnswer(option)}
                  disabled={showAnswer}
                  style={{
                    width: "100%",
                    padding: "12px",
                    margin: "8px 0",
                    borderRadius: "10px",
                    border: "none",
                    fontSize: "16px",
                    cursor: "pointer",
                    background: bgColor,
                    color: showAnswer ? "white" : "black",
                  }}
                >
                  {option}
                </button>
              );
            })}

            {showAnswer && (
              <h3 style={{ marginTop: "15px", color: "green" }}>
                ✅ Correct Answer: {questions[currentQ].answer}
              </h3>
            )}
          </div>
        )}
      </div>
    </div>
  );
};

export default App;
