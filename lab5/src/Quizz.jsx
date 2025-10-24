import React, { useState, useEffect } from "react";
import {
  Container,
  Form,
  Button,
  Card,
  Alert,
  Row,
  Col,
} from "react-bootstrap";
export default function Quizz() {
  // cây hỏi
  const quizData = [
    {
      question: "Món ăn sáng mà bạn yêu thích",
      answers: ["Phở", "Bánh mì", "Bún bò", "Hủ tiếu"],
      correctAnswer: "Bún bò",
    },
    {
      question: "Thể loại game nào bạn thích chơi",
      answers: ["Fps", "Stealth", "Soul-like", "Open World"],
      correctAnswer: "Open World",
    },
  ];
  const [currentQuestion, setCurrentQuestion] = useState(0);
  const [selectedAnswer, setSelectedAnswer] = useState("");
  const [score, setScore] = useState(0);
  const [showResult, setShowResult] = useState(false);
  const [showFeedback, setShowFeedback] = useState(false);
  const [isCorrect, setIsCorrect] = useState(false);

  // Bước 3: useEffect Hook - có thể dùng để log state changes
  useEffect(() => {
    console.log("Current question:", currentQuestion);
  }, [currentQuestion]);

  // Bước 4: Handle answer selection
  const handleAnswerChange = (e) => {
    setSelectedAnswer(e.target.value);
  };

  // Bước 5: Check answer and move to next question
  const handleNext = () => {
    // Kiểm tra đáp án
    if (selectedAnswer === quizData[currentQuestion].correctAnswer) {
      setScore(score + 1);
    }

    // Chuyển câu hỏi hoặc hiện kết quả
    if (currentQuestion + 1 < quizData.length) {
      setCurrentQuestion(currentQuestion + 1);
      setSelectedAnswer("");
    } else {
      setShowResult(true);
    }
  };

  // Restart quiz
  const handleRestart = () => {
    setCurrentQuestion(0);
    setSelectedAnswer("");
    setScore(0);
    setShowResult(false);
  };
  if (showResult) {
    return (
      <Container className="py-5">
        <Row>
          <Col md={6}>
            <Card className="shadow">
              <Card.Header className="bg-white">
                <h5 className="text-danger mb-0">Question {quizData.length}</h5>
                <p className="mb-0 mt-2">
                  {quizData[quizData.length - 1].question}
                </p>
              </Card.Header>
              <Card.Body>
                {quizData[quizData.length - 1].answers.map((answer, index) => (
                  <Form.Check
                    key={index}
                    type="radio"
                    id={`result-${index}`}
                    label={answer}
                    disabled
                    checked={
                      answer === quizData[quizData.length - 1].correctAnswer
                    }
                    className="mb-2"
                  />
                ))}
                <Button
                  variant="danger"
                  className="mt-3"
                  onClick={handleRestart}
                >
                  Restart
                </Button>
              </Card.Body>
            </Card>
          </Col>

          <Col md={6}>
            <div className="text-center">
              <h2 className="text-danger mb-4">Quiz Completed!</h2>
              <Alert variant="light" className="border">
                <h4>Your score: {score}</h4>
              </Alert>
            </div>
          </Col>
        </Row>
      </Container>
    );
  }

  // Hiển thị câu hỏi hiện tại
  return (
    <Container className="py-5">
      <Row>
        <Col md={8} className="mx-auto">
          <Card className="shadow">
            <Card.Header className="bg-white border-bottom">
              <h5 className="text-danger mb-0">
                Question {currentQuestion + 1}
              </h5>
              <p className="mb-0 mt-2 h5">
                {quizData[currentQuestion].question}
              </p>
            </Card.Header>
            <Card.Body>
              <Form>
                {quizData[currentQuestion].answers.map((answer, index) => (
                  <Form.Check
                    key={index}
                    type="radio"
                    id={`answer-${index}`}
                    name="answer"
                    value={answer}
                    label={answer}
                    checked={selectedAnswer === answer}
                    onChange={handleAnswerChange}
                    className="mb-3"
                    disabled={showFeedback}
                  />
                ))}
              </Form>

              {/* Hiển thị feedback khi trả lời */}
              {showFeedback && (
                <Alert
                  variant={isCorrect ? "success" : "danger"}
                  className="mt-3"
                >
                  {isCorrect ? (
                    <strong>Đúng rồi!</strong>
                  ) : (
                    <>
                      <strong>Sai rồi!</strong>
                      <br />
                      Đáp án đúng là:{" "}
                      <strong>{quizData[currentQuestion].correctAnswer}</strong>
                    </>
                  )}
                </Alert>
              )}

              <Button
                variant="danger"
                onClick={handleNext}
                disabled={!selectedAnswer || showFeedback}
                className="mt-3"
              >
                Next
              </Button>
            </Card.Body>
          </Card>
        </Col>
      </Row>
    </Container>
  );
}
