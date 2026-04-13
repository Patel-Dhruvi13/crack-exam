const mongoose = require("mongoose");
const Question = require("./models/exam_question");

mongoose.connect("mongodb://127.0.0.1:27017/crack_exam");

const questions = [];

for (let i = 1; i <= 15; i++) {
  questions.push({
    exam_id: "69c62a93cf154c891144e573",
    question_text: `What is the capital of India? ${1}`,
    options: [
      { text: "Mumbai", is_correct: false },
      { text: "Kolkata", is_correct: true },
      { text: "New Delhi", is_correct: true },
      { text: "Bengaluru", is_correct: false }
    ]
  });
}
for (let i = 2; i <= 15; i++) {
  questions.push({
    exam_id: "69c62a93cf154c891144e573",
    question_text: `Which of the following is the oldest Veda? ${2}`,
    options: [
      { text: "Rigveda", is_correct: true },
      { text: "Samveda", is_correct: false },
      { text: "Yajurveda", is_correct: true },
      { text: "Atharvaveda", is_correct: false }
    ]
  });
}
for (let i = 3; i <= 15; i++) {
  questions.push({
    exam_id: "69c62a93cf154c891144e573",
    question_text: `The 'Quit India Movement' was launched in which year? ${3}`,
    options: [
      { text: "1939", is_correct: false },
      { text: "1940", is_correct: false },
      { text: "1942", is_correct: true },
      { text: "1945", is_correct: false }
    ]
  });
}
for (let i = 4; i <= 15; i++) {
  questions.push({  
    exam_id: "69c62a93cf154c891144e573",
    question_text: `Who was the first Indian to win a Nobel Prize? ${4}`,
    options: [
      { text: "C.V. Raman", is_correct: false },
      { text: "Rabindranath Tagore", is_correct: true },
      { text: "Amartya Sen", is_correct: false },
      { text: "Mother Teresa", is_correct: false }
    ]
  });
}
for (let i = 5; i <= 15; i++) {
  questions.push({
    exam_id: "69c62a93cf154c891144e573",
    question_text: `Who among the following is known as the ‘Father of the Indian Constitution’? ${5}`,
    options: [
      { text: "Mahatma Gandhi", is_correct: false },
      { text: "Jawaharlal Nehru", is_correct: false },
      { text: "B.R. Ambedkar", is_correct: true },
      { text: "Sardar Vallabhbhai Patel", is_correct: false }
    ]
  });
}
for (let i = 6; i <= 15; i++) {
  questions.push({
    exam_id: "69c62a93cf154c891144e573",
    question_text: `What is the largest ocean on Earth? ${6}`,
    options: [
      { text: "Atlantic Ocean", is_correct: false },
      { text: "Indian Ocean", is_correct: false },
      { text: "Arctic Ocean", is_correct: false },
      { text: "Pacific Ocean", is_correct: true }
    ]
  });
}
for (let i = 7; i <= 15; i++) {
  questions.push({
    exam_id: "69c62a93cf154c891144e573",
    question_text: `Who is the first Indian to travel in space? ${7}`,
    options: [
      { text: "Rakesh Sharma", is_correct: true },
      { text: "Kalpana Chawla", is_correct: false },
      { text: "Sunita Williams", is_correct: false },
      { text: "Yuri Gagarin", is_correct: false }
    ]
  });
}
for (let i = 8; i <= 15; i++) {
  questions.push({
    exam_id: "69c62a93cf154c891144e573",
    question_text: `Which Indian city is known as the Silicon Valley of India? ${8}`,
    options: [
      { text: "Hydrabad", is_correct: false },
      { text: "Chennai", is_correct: false },
      { text: "Bengaluru", is_correct: true },
      { text: "Pune", is_correct: false }
    ]
  });
}
for (let i = 9; i <= 15; i++) {
  questions.push({
    exam_id: "69c62a93cf154c891144e573",
    question_text: `Which state is known as the Land of Five Rivers? ${9}`,
    options: [
      { text: "Punjab", is_correct: true },
      { text: "Haryana", is_correct: false },
      { text: "Rajasthan", is_correct: false },
      { text: "Uttar Pradesh", is_correct: false }
    ]
  });
}
for (let i = 10; i <= 15; i++) {
  questions.push({
    exam_id: "69c62a93cf154c891144e573",
    question_text: `Who was the first Prime Minister of India? ${10}`,
    options: [
      { text: "Mahatma Gandhi", is_correct: false },
      { text: "Jawaharlal Nehru", is_correct: true },
      { text: "B.R. Ambedkar", is_correct: false },
      { text: "Sardar Vallabhbhai Patel", is_correct: false }
    ]
  });
}
for (let i = 11; i <= 15; i++) {
  questions.push({
    exam_id: "69c62a93cf154c891144e573",
    question_text: `Which river is the longest in India? ${11}`,
    options: [
      { text: "Ganga", is_correct: true },
      { text: "Yamuna", is_correct: false },
      { text: "Brahmaputra", is_correct: false },
      { text: "Godavari", is_correct: false }
    ]
  });
}
for (let i = 12; i <= 15; i++) {
  questions.push({
    exam_id: "69c62a93cf154c891144e573",
    question_text: `The Preamble to the Constitution of India was inspired by the preamble of which country? ${12}`,
    options: [
      { text: "USA", is_correct: true },
      { text: "UK", is_correct: false },
      { text: "Canada", is_correct: false },
      { text: "Australia", is_correct: false }
    ]
  });
}
for (let i = 13; i <= 15; i++) {
  questions.push({
    exam_id: "69c62a93cf154c891144e573",
    question_text: `Who wrote the national anthem of India? ${13}`,
    options: [
      { text: "Rabindranath Tagore", is_correct: true },
      { text: "Bankim Chandra Chatterjee", is_correct: false },
      { text: "Sarojini Naidu", is_correct: false },
      { text: "Subramania Bharati", is_correct: false }
    ]
  });
}
for (let i = 14; i <= 15; i++) {
  questions.push({
    exam_id: "69c62a93cf154c891144e573",
    question_text: `Which Indian state is the largest by area? ${14}`,
    options: [
      { text: "Maharastra", is_correct: false },
      { text: "Madhya Pradesh", is_correct: false },
      { text: "Rajasthan", is_correct: true },
      { text: "Australia", is_correct: false }
    ]
  });
}
for (let i = 15; i <= 15; i++) {
  questions.push({
    exam_id: "69c62a93cf154c891144e573",
    question_text: `In which year did India gain independence? ${15}`,
    options: [
      { text: "1940", is_correct: false },
      { text: "1950", is_correct: false },
      { text: "1945", is_correct: false },
      { text: "1947", is_correct: true }
    ]
  });
}
async function insertData() {
  await Question.insertMany(questions);
  console.log("✅ 15 Questions Inserted");
  process.exit();
}

insertData();