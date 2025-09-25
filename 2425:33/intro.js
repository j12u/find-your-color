let currentColors = []; // 현재 색상 팔레트
let targetColors = [];  // 목표 색상 팔레트
let transitionProgress = 0; // 전환 진행도 (0에서 1까지)

// 노이즈 설정
let simplex;
let z = 0;
let contraction = 0.001;
let gap = 5;
let dotSize = 5;


// 무채색 계열 색상 팔레트 초기화 함수
function generateRandomColors() {
  return Array.from({ length: 5 }, () => {
    let v = random(0, 255); // 0~255 범위의 무채색 (R=G=B)
    return [v, v, v];
  });
}
function setup() {
  let cnv = createCanvas(windowWidth, windowHeight);
  cnv.parent("noise-container");
  noStroke();

  simplex = new SimplexNoise();

  // 초기 색상 팔레트 설정
  currentColors = generateRandomColors();
  targetColors = generateRandomColors();
}

function draw() {
  background(0);

  // 색상 팔레트 전환
  transitionProgress += 0.01; // 전환 속도 조절
  if (transitionProgress >= 1) {
    transitionProgress = 0;
    currentColors = targetColors;
    targetColors = generateRandomColors(); // 새로운 목표 색상 생성
  }

  // 부드럽게 보간된 색상 계산
  let blendedColors = currentColors.map((c, i) => {
    let targetColor = targetColors[i];
    return [
      lerp(c[0], targetColor[0], transitionProgress),
      lerp(c[1], targetColor[1], transitionProgress),
      lerp(c[2], targetColor[2], transitionProgress)
    ];
  });

  // 노이즈 기반 점 그리기
  for (let x = 0; x < width; x += gap) {
    for (let y = 0; y < height; y += gap) {
      let n = (simplex.noise3D(x * contraction, y * contraction, z) + 1) / 2;

      // 색상 보간
      let colorIndex = floor(n * (blendedColors.length - 1));
      let nextColorIndex = (colorIndex + 1) % blendedColors.length;
      let c1 = blendedColors[colorIndex];
      let c2 = blendedColors[nextColorIndex];
      let t = n * (blendedColors.length - 1) - colorIndex;

      let r = lerp(c1[0], c2[0], t);
      let g = lerp(c1[1], c2[1], t);
      let b = lerp(c1[2], c2[2], t);

      fill(r, g, b);
      ellipse(x, y, dotSize, dotSize);
    }
  }

  z += 0.01; // 노이즈 애니메이션 속도
}

function windowResized() {
  resizeCanvas(windowWidth, windowHeight);
}

