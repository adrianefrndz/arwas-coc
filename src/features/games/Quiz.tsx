import { useState } from "react";

const questions = [
  {
    question: "Who built the ark?",
    options: ["Moses", "Noah", "Abraham", "David"],
    answer: "Noah",
  },
  {
    question: "How many days did God create the world?",
    options: ["5", "6", "7", "10"],
    answer: "6",
  },
  {
    question: "Who was thrown into the lion's den?",
    options: ["Daniel", "Elijah", "Joseph", "David"],
    answer: "Daniel",
  },
  {
    question: "What is the first book of the Bible?",
    options: ["Exodus", "Genesis", "Leviticus", "Numbers"],
    answer: "Genesis",
  },
  {
    question: "Who led the Israelites out of Egypt?",
    options: ["Moses", "Aaron", "Joshua", "Caleb"],
    answer: "Moses",
  },
  {
    question: "What did God give Moses on Mount Sinai?",
    options: ["The Ark", "The Ten Commandments", "A staff", "Bread"],
    answer: "The Ten Commandments",
  },
  {
    question: "Who is known for his wisdom and built the temple?",
    options: ["Saul", "David", "Solomon", "Samuel"],
    answer: "Solomon",
  },
  {
    question: "Which sea did God part for the Israelites?",
    options: ["Red Sea", "Dead Sea", "Sea of Galilee", "Mediterranean Sea"],
    answer: "Red Sea",
  },
  {
    question: "Who denied Jesus three times?",
    options: ["Peter", "John", "James", "Judas"],
    answer: "Peter",
  },
  {
    question: "Who was the first king of Israel?",
    options: ["David", "Saul", "Solomon", "Samuel"],
    answer: "Saul",
  },
];

const encouragementVerses = [
  "“Your word is a lamp to my feet.” – Psalm 119:105",
  "“Trust in the Lord with all your heart.” – Proverbs 3:5",
  "“I can do all things through Christ who strengthens me.” – Philippians 4:13",
  "“Let all that you do be done in love.” – 1 Corinthians 16:14",
  "“The Lord is my light and my salvation; whom shall I fear?” – Psalm 27:1",
  "“Be strong and courageous. Do not be afraid; do not be discouraged, for the Lord your God will be with you wherever you go.” – Joshua 1:9",
  "“Cast all your anxiety on him because he cares for you.” – 1 Peter 5:7",
  "“The steadfast love of the Lord never ceases; his mercies never come to an end.” – Lamentations 3:22",
  "“Commit your work to the Lord, and your plans will be established.” – Proverbs 16:3",
  "“Rejoice in hope, be patient in tribulation, be constant in prayer.” – Romans 12:12",
];

const randomVerse =
  encouragementVerses[Math.floor(Math.random() * encouragementVerses.length)];

export default function BibleQuizSection() {
  const [started, setStarted] = useState(false);
  const [current, setCurrent] = useState(0);
  const [score, setScore] = useState(0);
  const [finished, setFinished] = useState(false);

  const handleAnswer = (option: string) => {
    if (option === questions[current].answer) {
      setScore((prev) => prev + 1);
    }

    if (current + 1 < questions.length) {
      setCurrent((prev) => prev + 1);
    } else {
      setFinished(true);
    }
  };

  const handleRestart = () => {
    setStarted(false);
    setCurrent(0);
    setScore(0);
    setFinished(false);
  };

  return (
    <section className="bg-gray-50 py-12 px-8 text-center">
      <h2 className="text-2xl md:text-4xl font-bold text-primary mb-4">
        Bible Quiz
      </h2>

      {/* INTRO */}
      {!started && (
        <button
          onClick={() => setStarted(true)}
          className="bg-[#5A7863] text-[8px] md:text-[12px] text-white px-6 py-2 rounded-lg hover:bg-[#5A7863]/80 transition">
          Let’s Try
        </button>
      )}

      {/* QUIZ */}
      {started && (
        <div className="max-w-md mx-auto mt-6">
          {/* Progress */}
          {!finished && (
            <div className="w-full bg-gray-200 rounded-full h-2 mb-4">
              <div
                className="bg-primary h-2 rounded-full transition-all"
                style={{
                  width: `${((current + 1) / questions.length) * 100}%`,
                }}
              />
            </div>
          )}

          {/* FINISHED */}
          {finished ? (
            <div className="bg-white p-6 rounded-xl shadow-md text-[10px] md:text-[14px]">
              <p className="text-[10px] md:text-[14px mb-2">
                Your Score: {score} / {questions.length}
              </p>
              <p className="italic text-green-700 mb-4 ">{randomVerse}</p>
              <button
                onClick={handleRestart}
                className="bg-primary text-[8px] md:text-[12px] text-[#5A7863] px-6 py-2 rounded-lg hover:bg-primary/80 transition">
                Try Again
              </button>
            </div>
          ) : (
            /* QUESTION CARD */
            <div className="bg-white p-2 md:p-6 rounded-xl shadow-md">
              <p className="text-sm text-gray-500 mb-1">
                Question {current + 1} of {questions.length}
              </p>
              <h3 className="font-semibold mb-4 text-[10px] md:text-[14px]">
                {questions[current].question}
              </h3>

              <div className="flex flex-col gap-2">
                {questions[current].options.map((opt) => (
                  <button
                    key={opt}
                    onClick={() => handleAnswer(opt)}
                    className="border rounded-lg py-2 px-4 text-[8px] md:text-[12px] hover:bg-gray-100 transition">
                    {opt}
                  </button>
                ))}
              </div>
            </div>
          )}
        </div>
      )}
    </section>
  );
}
