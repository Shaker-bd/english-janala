const loadLesson = () => {
  fetch("https://openapi.programming-hero.com/api/levels/all")
    .then((response) => response.json())
    //.then((data) => console.log(data.data)); // Because data is in the data key in the object.
    .then((data) => displayLesson(data.data)); // Calling function displayLesson
};

// Remove Active function
const removeActive = () => {
  const allLessonBtn = document.querySelectorAll(".lesson-btn");
  allLessonBtn.forEach((btn) => {
    btn.classList.remove("active");
  });
};
// level Word load Section
const loadLevelWord = (id) => {
  const url = `https://openapi.programming-hero.com/api/level/${id}`;
  fetch(url)
    .then((res) => res.json())
    .then((data) => {
      displayWord(data.data);
      removeActive(); //For remove all active class
      const clickedLessonBtn = document.getElementById(`lesson-btn-${id}`);
      clickedLessonBtn.classList.add("active"); // For add active class
    });
};

// Word card
const displayWord = (words) => {
  const wordContainer = document.getElementById("word-container");
  wordContainer.innerHTML = "";
  if (words.length === 0) {
    wordContainer.innerHTML = `
<div
        id="empty-message"
        class="empty-message text-center p-10 space-y-5 col-span-full"
      >
        <img class="mx-auto" src="./assets/alert-error.png" alt="" />
        <p class="font-bangla font-medium">
          এই Lesson এ এখনো কোন Vocabulary যুক্ত করা হয়নি।
        </p>
        <h2 class=" text-2xl md:text-3xl font-bold">নেক্সট Lesson এ যান</h2>
      </div>
`;
    return;
  }
  words.forEach((word) => {
    const card = document.createElement("div");
    card.innerHTML = `
    <div class="bg-white text-center py-10 px-5 shadow-lg m-2 space-y-4 rounded-lg">
        <h1 class="text-2xl font-bold">${
          word.word ? word.word : "Word not exist"
        }</h1>
        <p class="font-semibold">Meaning / Pornunciation</p>
        <div class="font-bangla font-bold text-xl">"${
          word.meaning ? word.meaning : "Meaning not exist"
        } / ${
      word.pronunciation ? word.pronunciation : "Pronunciation not exist"
    }"</div>
        <div class="flex items-center justify-between px-5">
          <button class="btn"><i class="fa-solid fa-circle-info"></i></button>
          <button class="btn"><i class="fa-solid fa-volume-high"></i></button>
        </div>
      </div>
    `;
    wordContainer.append(card);
  });
};
// Lesson Button part
const displayLesson = (lessons) => {
  const lessonContainer = document.getElementById("lesson-container");
  lessonContainer.innerHTML = "";
  for (let lesson of lessons) {
    const btnDiv = document.createElement("div");
    btnDiv.innerHTML = `
    <button id="lesson-btn-${lesson.level_no}" onclick = "loadLevelWord(${lesson.level_no})" class="btn btn-outline btn-primary lesson-btn"><i class="fa-solid fa-book-open"></i> lesson- ${lesson.level_no}</button>
    `;
    lessonContainer.append(btnDiv);
  }
};

loadLesson();
