// resultPage.js

export function initializeResultPage() {
    const resultPage = document.createElement("div");
    resultPage.id = "result-page";
    resultPage.style.display = "none"; // 초기에는 숨김
    resultPage.style.width = "100%";
    resultPage.style.height = "100%";
    resultPage.style.backgroundColor = "black";
    resultPage.style.position = "fixed"; // fixed로 변경
    resultPage.style.top = "0";
    resultPage.style.left = "0";
    resultPage.style.zIndex = "1000"; // 다른 요소들보다 위에 표시
    document.body.appendChild(resultPage);
}
export function renderResultNoise(colors) {
    const canvasContainer = document.getElementById("result-page");
    const sketch = (p) => {
        let noiseScale = 0.002;
        let simplex;
        let z = 0;
        let gap = 9;
        let dotSize = 9;
        let interactions = [];
        
        let baseInteractionRadius = 50; // 기본 반경
        let maxInteractionRadius = 200; // 최대 반경
        let interactionGrowthRate = 1.5; // 터치 지속 시 반경 증가 속도
        let interactionDecayRate = 2; // 터치를 떼면 줄어드는 속도

        p.setup = () => {
            p.createCanvas(canvasContainer.offsetWidth, canvasContainer.offsetHeight);
            p.noStroke();
            simplex = new window.SimplexNoise();
            p.frameRate(30);
            p.loop();
        };

        p.draw = () => {
            p.background(0);
            let colorsArray = colors || [];

            for (let x = 0; x < p.width; x += gap) {
                for (let y = 0; y < p.height; y += gap) {
                    let n = (simplex.noise3D(x * noiseScale, y * noiseScale, z) + 1) / 2;
                    let fillColor;

                    // 인터랙션 효과 적용
                    let distanceModifier = 0;
                    interactions.forEach((interaction) => {
                        let d = p.dist(x, y, interaction.x, interaction.y);
                        if (d < interaction.radius) {
                            let influence = (interaction.radius - d) / interaction.radius;
                            distanceModifier += influence * 0.3;
                        }
                    });

                    n = p.constrain(n + distanceModifier, 0, 1);

                    if (colorsArray.length === 0) {
                        fillColor = p.color(0);
                    } 
                    else if (colorsArray.length === 1) {
                        let baseRGB = parseRGB(colorsArray[0]);
                        let alphaVal = 0.1 + 0.9 * n;
                        fillColor = p.color(baseRGB[0], baseRGB[1], baseRGB[2], alphaVal * 255);
                    } 
                    else {
                        fillColor = getMixedColor(p, colorsArray, n);
                    }

                    p.fill(fillColor);
                    p.ellipse(x, y, dotSize, dotSize);
                }
            }

            z += 0.01;

            // 인터랙션 반경 조정 (터치 유지하면 커지고, 떼면 작아짐)
            interactions.forEach((interaction) => {
                if (interaction.active) {
                    if (interaction.radius < maxInteractionRadius) {
                        interaction.radius += interactionGrowthRate;
                    }
                } else {
                    interaction.radius -= interactionDecayRate;
                    if (interaction.radius < 0) {
                        interactions.splice(interactions.indexOf(interaction), 1);
                    }
                }
            });
        };

        p.windowResized = () => {
            p.resizeCanvas(canvasContainer.offsetWidth, canvasContainer.offsetHeight);
        };

        function getMixedColor(p, colorArray, t) {
            if (colorArray.length === 0) {
                return p.color(0);
            } else if (colorArray.length === 1) {
                let baseRGB = parseRGB(colorArray[0]);
                let alphaVal = 0.1 + 0.9 * t;
                return p.color(baseRGB[0], baseRGB[1], baseRGB[2], alphaVal * 255);
            } else {
                let n = colorArray.length;
                let scaledT = t * (n - 1);
                let idx = Math.floor(scaledT);
                let localT = scaledT - idx;
            
                let c1 = parseRGB(colorArray[idx]);
                let c2 = parseRGB(colorArray[(idx + 1) % n]);
            
                let r = p.lerp(c1[0], c2[0], localT);
                let g = p.lerp(c1[1], c2[1], localT);
                let b = p.lerp(c1[2], c2[2], localT);
            
                return p.color(r, g, b);
            }
        }

        function parseRGB(rgbString) {
            let match = rgbString.match(/\d+/g);
            if (!match) return [0, 0, 0];
            return match.map(Number);
        }

        // 터치 또는 마우스 클릭 시작
        p.mousePressed = () => {
            addInteraction(p.mouseX, p.mouseY);
        };

        p.touchStarted = () => {
            addInteraction(p.touches[0].x, p.touches[0].y);
            return false;
        };

        // 🚀 터치 & 마우스 드래그: 노이즈 반응 중심이 따라 움직이게 변경
        p.touchMoved = () => {
            if (interactions.length > 0) {
                let lastInteraction = interactions[interactions.length - 1];
                lastInteraction.x = p.touches[0].x;
                lastInteraction.y = p.touches[0].y;
            }
        };

        p.mouseDragged = () => {
            if (interactions.length > 0) {
                let lastInteraction = interactions[interactions.length - 1];
                lastInteraction.x = p.mouseX;
                lastInteraction.y = p.mouseY;
            }
        };

        // 터치 또는 마우스 클릭 해제
        p.mouseReleased = () => {
            endInteraction();
        };

        p.touchEnded = () => {
            endInteraction();
        };

        function addInteraction(x, y) {
            let newInteraction = {
                x: x,
                y: y,
                radius: baseInteractionRadius, // 초기 반경
                active: true, // 터치 중 상태
            };
            interactions.push(newInteraction);
        }

        function endInteraction() {
            if (interactions.length > 0) {
                interactions[interactions.length - 1].active = false;
            }
        }
    };

    new p5(sketch, canvasContainer);
}
