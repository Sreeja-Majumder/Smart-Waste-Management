import { useEffect, useState } from "react";

const API_BASE_URL = import.meta.env.VITE_API_BASE_URL || "http://localhost:5000/api";

function Quiz() {
  const [quizzes, setQuizzes] = useState([]);
  const [currentQuestion, setCurrentQuestion] = useState(0);
  const [selectedAnswer, setSelectedAnswer] = useState("");
  const [score, setScore] = useState(0);
  const [finished, setFinished] = useState(false);

  useEffect(() => {
    const fetchQuizzes = async () => {
      try {
        const response = await fetch(
          `${API_BASE_URL}/quizzes`
        );

        const data = await response.json();

        setQuizzes(data.data);
      } catch (error) {
        console.error("Error fetching quizzes:", error);
      }
    };

    fetchQuizzes();
  }, []);

  const handleAnswer = (answer) => {
    setSelectedAnswer(answer);

    if (answer === quizzes[currentQuestion].correctAnswer) {
      setScore(score + 1);
    }
  };

  const nextQuestion = () => {
    setSelectedAnswer("");

    if (currentQuestion + 1 < quizzes.length) {
      setCurrentQuestion(currentQuestion + 1);
    } else {
      setFinished(true);
    }
  };

  if (quizzes.length === 0) {
    return <p>Loading quiz...</p>;
  }

  if (finished) {
    return (
      <div>
        <h1>Quiz Completed 🎉</h1>
        <p>
          Your Score: {score} / {quizzes.length}
        </p>
      </div>
    );
  }

  const quiz = quizzes[currentQuestion];

  return (
    <div className="quiz-page">

      <h1>Waste Management Quiz</h1>

      <h2>
        {currentQuestion + 1}. {quiz.question}
      </h2>

      <div>
        {quiz.options.map((option) => (
          <button
            key={option}
            onClick={() => handleAnswer(option)}
          >
            {option}
          </button>
        ))}
      </div>

      {selectedAnswer && (
        <button onClick={nextQuestion}>
          {currentQuestion + 1 === quizzes.length
            ? "Finish Quiz"
            : "Next Question"}
        </button>
      )}

    </div>
  );
}

export default Quiz;