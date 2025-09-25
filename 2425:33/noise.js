let simplex; 
let z = 0;

let contraction = 0.5;
let gap = 9;
let dotSize = 9;
let amp = 0.5; // 노이즈 진폭 (기본값 1.0)

// 노이즈 크기
function setup() {
  let cnv = createCanvas(windowWidth, windowHeight); // 가로를 화면 너비(windowWidth)로 설정
  cnv.parent("noise-container"); // HTML의 div#noise-container 안에 삽입


  noStroke();

  simplex = new SimplexNoise();
  console.log("Canvas initialized successfully!");
}


function draw() {
    background(0);
    let colorsArray = window.userSelectedColorArray || [];
  
    for (let x = 0; x < width; x += gap) {
      for (let y = 0; y < height; y += gap) {
        let n = (simplex.noise3D(x * 0.002, y * 0.002, z) + 1) / 2; // 노이즈 값 계산
        let fillColor;
  
        
        if (colorsArray.length === 0) {
          // 아직 아무것도 선택 안 했다면 -> 검정색
          fillColor = color(0);
        } 
        else if (colorsArray.length === 1) {
          // ------ (새로 추가) 단색 + 노이즈 알파 ------
          let baseRGB = parseRGB(colorsArray[0]);  // [r, g, b]
          
          // 예: n(0~1)에 따라 투명도(알파) 0.1~1.0 로 변환
          let alphaVal = 0.1 + 0.9 * n;
          
          // p5의 color()에서 알파는 0~255 범위(기본) 
          // => alphaVal(0.1~1.0)에 255를 곱해 적용
          fillColor = color(baseRGB[0], baseRGB[1], baseRGB[2], alphaVal * 255);
        } 
        else {
          // 2개 이상 색이 있을 때 => 다중 색 보간
          fillColor = getMixedColor(colorsArray, n);
        }
  
        fill(fillColor);
        ellipse(x, y, dotSize, dotSize);
      }
    }
  
    // 노이즈 시간값 증가
    z += 0.01;
  }  

function windowResized() {
  resizeCanvas(windowWidth, windowHeight);
}


function getMixedColor(colorArray, t) {
    if (colorArray.length === 0) {
      // 선택된 색이 전혀 없을 경우(아직 아무것도 고르지 않음)
      return color(0);
    } else if (colorArray.length === 1) {
      // 색이 단 1개뿐이라면 → 그 색을 기반으로 노이즈값에 따라 알파(투명도) 변화
      let baseRGB = parseRGB(colorArray[0]);  // [r, g, b]
      let alphaVal = 0.1 + 0.9 * t;           // t: 0~1 → 알파 0.1~1.0 범위
      return color(baseRGB[0], baseRGB[1], baseRGB[2], alphaVal);
    } else {

      // 2개 이상 → 기존처럼 다중 색상 보간
      let n = colorArray.length;
      let scaledT = t * (n - 1);
      let idx = floor(scaledT);
      let localT = scaledT - idx;
  
      let c1 = parseRGB(colorArray[idx]);
      let c2 = parseRGB(colorArray[(idx + 1) % n]);
  
      let r = lerp(c1[0], c2[0], localT);
      let g = lerp(c1[1], c2[1], localT);
      let b = lerp(c1[2], c2[2], localT);
  
      return color(r, g, b);
    }
  }
  

// "rgb(r,g,b)" -> p5 color
function parseP5Color(rgbString) {
  let [r, g, b] = parseRGB(rgbString);
  return color(r, g, b);
}

// "rgb(r,g,b)" -> [r,g,b]
function parseRGB(rgbString) {
  let match = rgbString.match(/\d+/g);
  if (!match) return [0, 0, 0];
  return match.map(Number);
}
