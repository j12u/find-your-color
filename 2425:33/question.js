let currentQuestionIndex = 0; // 현재 질문 인덱스
const questions = [
    {
      id: 1,
      text: "Q1. When you have to give a presentation, you are:",
      options: [
        { text: "1.  I wish the world would just end right now", color: "rgb(163, 232, 255)" }, //높은 
        { text: "2.  I just want to practice as much as possible and finish it without messing up.", color: "rgb(211, 244, 255)" }, //낮은
        { text: "3.  I'm a little nervous, but connecting with people isn't so bad.", color: "rgb(253, 152, 21)" }, //낮은
        { text: "4.  I can't wait to speak in front of everyone! This is my stage!", color: "rgb(255, 102, 0)" } //높은
      ]
    },
    {
      id: 2,
      text: "Q2. When you have to make small talk, you are:",
      options: [
        { text: "1. My mind goes blank. What am I supposed to say?", color: "rgb(163, 232, 255)" },
        { text: "2. I'd rather have some alone time, but I can manage.", color: "rgb(211, 244, 255)" },
        { text: "3. It's awkward at first, but once the conversation starts, it flows pretty naturally", color: "rgb(253, 152, 21)" },
        { text: "4. I'm so curious about this person! I wonder what they're like.", color: "rgb(255, 102, 0)" }
      ]
    },
    {
      id: 3,
      text: "Q3. When trying a new menu, you are:",
      options: [
        { text: "1. I always choose what I know and love", color: "rgb(18, 255, 117)" }, //s
        { text: "2. I usually go for familiar choices but occasionally try something new", color: "rgb(81, 255, 115)" },
        { text: "3. I pick something unique or with an interesting name from the menu.", color: "rgb(229, 96, 255)" },//n
        { text: "4. If the combination or ingredients are creative, I'm sold!", color: "rgb(124, 25, 174)" }
      ]
    },
    {
      id: 4,
      text: "Q4.When choosing a gift, you are:",
      options: [
        { text: "1. pick something practical that the person needs right now.", color: "rgb(18, 255, 117)" },//s
        { text: "2. I go for something useful but with a touch of sentiment.", color: "rgb(81, 255, 115)" },
        { text: "3. I pick something unique and unexpected to surprise them", color: "rgb(229, 96, 255)" }, //n
        { text: "4. I choose something creative and meaningful that connects to their future", color: "rgb(124, 25, 174)" }
      ]
    },
    {
      id: 5,
      text: "Q5. When a friend shares their worries with you, your response is:",
      options: [
        { text: "1. That must have been so hard... I completely understand how you feel.", color: "rgb(255, 33, 155)" }, //f
        { text: "2. It'll get better! I've been through something similar too", color: "rgb(255, 143, 205)" },
        { text: "3. Here's what I think might help you solve the problem", color: "rgb(5, 64, 255)" }, //t
        { text: "4. his is how you fix it—just follow this logical solution", color: "rgb(0, 24, 105)" }
      ]
    },
    {
      id: 6,
      text: "Q6. When a friend texts you saying they dyed their hair because they were feeling down, your response is:",
      options: [
        { text: "1. What happened? Why were you feeling down?", color: "rgb(255, 33, 155)" },
        { text: "2. Did it make you feel better? I hope it helped lift your mood.", color: "rgb(255, 143, 205)" },
        { text: "3. Are you okay? By the way, what color did you go for?", color: "rgb(5, 64, 255)" },
        { text: "4. What color did you choose?", color: "rgb(0, 24, 105)" }
      ]
    },
    {
      id: 7,
      text: "Q7. When traveling, you are:",
      options: [
        { text: "1. I don't need anything but myself—no plans required!", color: "rgb(255, 230, 0)" }, //p
        { text: "2. It's still a trip, so I'll look up a few places I want to visit.", color: "rgb(255, 245, 153)" },
        { text: "3. I have a loose plan, but I'm fine if things don't go as expected.", color: "rgb(155, 255, 238)" }, //j
        { text: "4. Not a minute wasted—I make a detailed schedule by the hour.", color: "rgb(0, 255, 213)" }
      ]
    },
    {
      id: 8,
      text: "Q8.When meeting a friend, you are:",
      options: [
        { text: "1. They'll probably contact me first.", color: "rgb(255, 238, 0)" },//p
        { text: "2. How about meeting around 3 PM-ish", color: "rgb(255, 245, 153)" },
        { text: "3. It's fine to check about time and location the morning of.", color: "rgb(155, 255, 238)" },
        { text: "4. We must decide the exact time and place several days in advance", color: "rgb(0, 255, 213)" }//j
      ]
    }
  ];
  
  
  // * *  * *  * * // 

  // 숫자 상태를 표시하는 영역 초기화
function initializeProgressNumbers() {
  const progressContainer = document.getElementById("progress-numbers");
  progressContainer.innerHTML = ""; // 초기화

  for (let i = 1; i <= questions.length; i++) {
    const number = document.createElement("span");
    number.textContent = i;
    number.style.margin = "0 10px";
    number.style.color = "#555"; // 기본 색상: 짙은 회색
    number.style.fontSize = "20px";
    number.style.fontWeight = "bold";
    number.setAttribute("id", `progress-number-${i}`); // 숫자에 고유 ID 설정
    progressContainer.appendChild(number);
  }
}

// 숫자 색상 업데이트
function updateProgressNumbers() {
  for (let i = 1; i <= questions.length; i++) {
    const numberElement = document.getElementById(`progress-number-${i}`);
    if (i <= currentQuestionIndex + 1) {
      numberElement.style.color = "#ccc"; // 진행된 숫자는 옅은 회색
    } else {
      numberElement.style.color = "#555"; // 나머지는 짙은 회색
    }
  }
}


  const questionGroups = [
    [1, 2],
    [3, 4],
    [5, 6],
    [7, 8]
  ];
  
  let selectedColors = {};   // 질문별 선택 색상
  let groupColors = {};      // 그룹별 혼합 색상
  
  
  // ★ p5(노이즈)에서 참조할 배열
  window.userSelectedColorArray = [];
  
  // 그룹ID 찾기
  function getGroupId(questionId) {
    for (let i = 0; i < questionGroups.length; i++) {
      if (questionGroups[i].includes(questionId)) {
        return i;
      }
    }
    return null;
  }

// 두 색상을 혼합하는 함수
function mixTwoColors(color1, color2) {
  if (!color1) return color2; // 첫 번째 색상이 없으면 두 번째 색상을 반환
  if (!color2) return color1; // 두 번째 색상이 없으면 첫 번째 색상을 반환

  // RGB 문자열에서 숫자 추출
  const rgb1 = color1.match(/\d+/g).map(Number);
  const rgb2 = color2.match(/\d+/g).map(Number);

  // 각 채널(R, G, B)의 평균 계산
  const mixed = [
    Math.floor((rgb1[0] + rgb2[0]) / 2),
    Math.floor((rgb1[1] + rgb2[1]) / 2),
    Math.floor((rgb1[2] + rgb2[2]) / 2)
  ];

  // 혼합된 색상 반환
  return `rgb(${mixed.join(", ")})`;
}


// 그룹 색상 업데이트
function updateGroupColor(groupId) {
  const groupQuestionIds = questionGroups[groupId];
  let mixedColor = null;

  groupQuestionIds.forEach((qId) => {
    const color = selectedColors[qId];
    if (color) {
      mixedColor = mixTwoColors(mixedColor, color);
    }
  });

  if (mixedColor) {
    groupColors[groupId] = mixedColor;
  }

  // 그룹 색상 표시 업데이트
  updateGroupColorDisplay();
}

// 그룹 색상 표시 업데이트
function updateGroupColorDisplay() {
  const groupColorContainer = document.getElementById("group-color-display");
  groupColorContainer.innerHTML = "";

  Object.entries(groupColors).forEach(([groupId, color]) => {
    const div = document.createElement("div");
    div.style.background = color;
    div.style.height = "50px";
    div.style.margin = "10px 0";
    div.style.borderRadius = "8px";
    div.style.display = "flex";
    div.style.alignItems = "center";
    div.style.justifyContent = "center";
    div.textContent = `Group ${parseInt(groupId) + 1}: ${color}`;
    groupColorContainer.appendChild(div);
  });
}

// 선택된 색상 배열 업데이트 (노이즈에 반영)
function updateUserSelectedColorArray() {
  // 현재 그룹별 색상만 노이즈에 전달
  window.userSelectedColorArray = Object.values(groupColors);
}

function showQuestion(index) {
  const question = questions[index];
  const questionId = question.id;

  // 질문 텍스트 업데이트
  document.getElementById("question-text").textContent = question.text;

  // 옵션 영역 초기화
  const optionsContainer = document.getElementById("options");
  optionsContainer.innerHTML = "";

  const backButton = document.getElementById("back-button");
  const nextButton = document.getElementById("next-button");
  const buttonContainer = document.getElementById("button-container");

  // Back 버튼 표시/숨기기 + 정렬 조정
  if (index === 0) {
    backButton.style.display = "none";
    backButton.style.pointerEvents = "none";

    // ✅ 첫 번째 질문일 때 버튼 컨테이너 오른쪽 정렬
    buttonContainer.classList.add("button-single-right");
  } else {
    backButton.style.display = "block";
    backButton.style.pointerEvents = "auto";

    // ✅ 이후 질문부터는 정렬 원래대로
    buttonContainer.classList.remove("button-single-right");
  }

  // Next 버튼은 기본적으로 숨김
  nextButton.style.display = "none";

  updateProgressNumbers();

  // 질문 옵션 렌더링
  question.options.forEach((option) => {
    const button = document.createElement("button");
    button.textContent = option.text;

    button.onclick = () => {
      selectedColors[questionId] = option.color;

      const groupId = getGroupId(questionId);
      if (groupId !== null) {
        updateGroupColor(groupId);
      }

      updateUserSelectedColorArray();

      nextButton.style.display = "block";
    };

    optionsContainer.appendChild(button);
  });
}

function finishQuiz() {
  // 기존 화면 숨기기
  document.getElementById("mobile-container").style.display = "none";

  // 결과 페이지 표시
  const resultPage = document.getElementById("result-page");
  resultPage.style.display = "block";

  // 결과 색상 기반 노이즈 렌더링
  renderResultNoise(window.userSelectedColorArray);

  // 결과 데이터 표시
  const finishContainer = document.getElementById("mixed-color-display");
  finishContainer.innerHTML = "";

  const finalText = document.createElement("div");
  finalText.textContent = "Quiz Completed! Your Group Colors:";
  finalText.style.marginTop = "20px";
  finishContainer.appendChild(finalText);

  Object.entries(groupColors).forEach(([groupId, color]) => {
    const div = document.createElement("div");
    div.style.background = color;
    div.style.height = "100px";
    div.style.margin = "10px 0";
    div.style.borderRadius = "8px";
    div.style.display = "flex";
    div.style.alignItems = "center";
    div.style.justifyContent = "center";
    div.textContent = `Group ${parseInt(groupId) + 1}: ${color}`;
    finishContainer.appendChild(div);
  });
}

// 결과 페이지 초기화 및 노이즈 렌더링 함수 가져오기
import { initializeResultPage, renderResultNoise } from './resultPage.js';

// DOM이 로드된 후 실행
document.addEventListener("DOMContentLoaded", () => {
  // 전역 초기화
  initializeProgressNumbers();
  showQuestion(currentQuestionIndex);

  // 결과 페이지 초기화
  initializeResultPage();

  // Back 버튼 클릭 이벤트
  document.getElementById("back-button").onclick = function () {
    if (currentQuestionIndex > 0) {
      // 현재 질문 ID 가져오기
      const currentQuestionId = questions[currentQuestionIndex].id;

      // 선택한 색상 삭제
      delete selectedColors[currentQuestionId];

      // 그룹 색상 다시 업데이트
      const groupId = getGroupId(currentQuestionId);
      if (groupId !== null) {
        updateGroupColor(groupId);
      }

      // 선택된 색상 배열 업데이트
      updateUserSelectedColorArray();

      // 이전 질문 표시
      currentQuestionIndex--;
      showQuestion(currentQuestionIndex);
    }
  };

  // Next 버튼 클릭 이벤트
  document.getElementById("next-button").onclick = function () {
    currentQuestionIndex++;
    if (currentQuestionIndex < questions.length) {
      showQuestion(currentQuestionIndex);
    } else {
      finishQuiz();
    }
  };
});

