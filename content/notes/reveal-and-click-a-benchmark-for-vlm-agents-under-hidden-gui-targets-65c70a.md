---
title: "Reveal-and-Click: A Benchmark for VLM Agents under Hidden GUI Targets"
authors:
  - Kyeongseon Kim
  - Jiyeon Son
  - Tae-Hyun Oh
year: 2026
venue: "2nd Workshop on Compositional Learning: Safety, Interpretability, and Agents at ICML 2026"
paper_type: Benchmark + Analysis + Diagnostic Training
status: reviewed
tags:
  - paper-review
  - vlm
  - gui-agent
  - benchmark
paper_url: https://openreview.net/pdf?id=zdfed8pwuk
code_url: ""
---

# Reveal-and-Click: A Benchmark for VLM Agents under Hidden GUI Targets

## 1. 기본 정보

**Title**  
[_Reveal-and-Click: A Benchmark for VLM Agents under Hidden GUI Targets_](https://openreview.net/pdf?id=zdfed8pwuk)

**Authors**  
Kyeongseon Kim*, Jiyeon Son*, Tae-Hyun Oh — School of Computing, KAIST  
\* Equal contribution

**Venue / Year**  
2nd Workshop on Compositional Learning: Safety, Interpretability, and Agents at ICML
2026, Seoul, South Korea

**논문 유형**  
Benchmark + Analysis + Diagnostic Training

**한 줄 요약**  
VLM 모델이 숨겨진 GUI 타깃을 잘 찾아내 상호작용까지 하는지 평가하는 Reveal-and-Click 벤치마크를 제안함.
결과적으로 현재 VLM 에이전트의 병목이 타깃 위치 찾기보다 visibility recovery (안보이는 타깃을 보이도록 하는 것) 행동 선택에 있음을 분석한다.

---

## 2. 배경·문제 정의

### 왜 이 연구를 했으며, 어떤 문제를 해결하는가?

- 기존 GUI grounding (사용자의 자연어 명령을 화면의 UI와 연결하는 것)은 화면에 이미 보이는 정적 타깃을 찾아 클릭하는 상황을 주로 평가한다.
- 실제 GUI에서는 타깃이 화면 밖에 있거나, hover·dropdown·tab·popup·시간 경과 등 특정 상호작용 후에야 보일 수 있다.
- 따라서 보이는 타깃의 위치를 찾는 능력만으로는 실제 GUI 에이전트의 능력을 충분히 평가하기 어렵다.

- **입력:** 현재 스크린샷, 자연어 instruction, 이전 action history
- **출력:** 타깃을 드러내기 위한 GUI action과 최종 클릭
- **가정 / 제약:** DOM, accessibility tree, target ID 없이 스크린샷만 사용하며, 허용된 action space 안에서 행동한다.
- **기존 문제 설정과의 차이:** 정적 GUI grounding이 보이는 타깃을 바로 클릭하는 문제라면, 이 논문은 타깃을 보이게 만드는 행동 선택까지 포함한다.

> VLM 에이전트가 보이지 않는 GUI 타깃을 스스로 reveal한 뒤 정확하게 grounding할 수 있는가?


### 검증할 가설

- 현재 VLM 에이전트는 hidden/non-actionable GUI target을 얼마나 잘 찾는가?
- 실패의 주된 원인은 타깃 위치를 찾지 못하는 것인가, 타깃을 보이게 하는 action을 선택하지 못하는 것인가?
- 부족한 GUI interaction action을 학습시키면 성능을 개선할 수 있는가?

---

## 3. 핵심 기여

### 이 논문이 새롭게 한 것

1. 타깃이 처음부터 보인다는 가정을 제거한 visibility-constrained grounding 문제를 정의했다.

2. 현실적인 GUI interaction을 재현하는 controllable mock environment와 Reveal-and-Click benchmark를 구축했다.

3. 현재 모델의 주요 병목이 단순 visual localization보다 visibility recovery action 선택에 있음을 실험으로 보였다. 

---

## 4. 방법

### 4.1 전체 구조

에이전트는 스크린샷, 자연어 지시, 이전 행동 이력을 바탕으로 타깃을 드러낼 상호작용을 선택하고, 타깃이 보인 후 위치를 확인해 클릭한다. 평가 대상은 최종 클릭뿐 아니라 그 이전의 reveal 과정이다.

### 4.2 문제 설정 및 핵심 구성요소

| 구성 요소                 | 내용                                                |
| --------------------- | ------------------------------------------------- |
| Input                 | 현재 screenshot, 자연어 instruction, 이전 action history |
| Output                | 타깃을 드러내는 action sequence와 최종 CLICK                |
| Model / Agent         | DOM 등 내부 구조 없이 화면만 보는 screenshot-only VLM agent   |
| 핵심 연산 또는 Action space | SCROLL, MOVE, DRAG, WAIT, CLICK                   |
```
- Screenshot: 현재 GUI 화면 이미지 (playwrite로 제어해서 모델이 행동을 하면 다시 캡쳐해서 제공)
- Instruction: 사용자가 원하는 목표만 적은 자연어 명령  
    예: `Click the Monthly Partnership Check-in document`
- Action History: 현재까지 모델이 수행한 행동 기록  
    예: `SCROLL → MOVE → WAIT`
```

| Action | 역할                  |
| ------ | ------------------- |
| SCROLL | 화면 밖 타깃 탐색          |
| MOVE   | hover 또는 tooltip 확인 |
| DRAG   | 가린 요소 이동            |
| WAIT   | 시간 경과에 따른 상태 변화 대기  |
| CLICK  | 타깃 선택               |

### 4.3 핵심 아이디어

- visibility constraint을 3개 유형과 7개 subtype으로 나눈다.

- Viewport (화면 밖에 타깃이 있음), Multi-State (GUI의 상태를 바꿔야 타깃이 보임), Temporal & Manipulation (시간이나 물리적인 변화가 필요함)의 3개의 유형

```
├── Type 1. Viewport Constraint
│   └── CT1-1 Scroll-based Exploration
│       └── 화면 밖에 있는 타깃을 스크롤해서 찾아야 하는 경우
│
├── Type 2. Multi-State Constraint
│   ├── CT2-1 Visual Disambiguation
│   │   └── 화면에 비슷하게 생긴 요소가 여러 개 있어 보기만 해서는
│   │       어떤 것이 정답인지 구분하기 어려운 경우
│   │       예: 마우스를 올리면 이름이나 Tooltip이 나타나는 상황
│   │
│   ├── CT2-2 Hidden State Activation
│   │   └── 타깃이 닫힌 메뉴, 탭, 사이드 패널 등
│   │       비활성 영역 안에 숨겨져 있는 경우
│   │
│   └── CT2-3 Removable Occlusion
│       └── 타깃은 존재하지만 Popup이나 Modal 같은
│           UI 요소가 앞을 가리고 있는 경우
│
└── Type 3. Temporal & Manipulation Constraint
    ├── CT3-1 Delayed State Activation
    │   └── 일정 시간이 지나야 타깃이 활성화되거나 나타나는 경우
    │
    ├── CT3-2 Dynamic Target Interaction
    │   └── 타깃이 움직이거나 UI 상태가 자동으로 변하는 경우
    │
    └── CT3-3 Movable Occlusion
        └── 다른 UI 요소가 타깃을 가리고 있으며,
            단순히 닫을 수 없어 직접 이동시켜야 하는 경우
```

- 단순 localization 성능과 타깃을 드러내기 위한 action selection 능력을 분리해 진단한다.

### 4.4 학습 또는 추론 방식

- **학습 데이터:** reference action을 사용한 SFT (성능 향상을 위한 실험에서 사용) / Behavior Cloning (사람이나 정답 에이전트가 한 행동을 그대로 따라해 배우는 학습)
- **Objective / Loss / Reward:** 사용 빈도가 낮은 MOVE, WAIT, DRAG에 더 큰 weight를 주고, 이후 GRPO (모델이 한 행동 중에 좋은 결과를 만든 행동을 강화하는 강화학습)에서 실제 GUI task 결과를 reward로 사용한다.
- **추론 절차:** 각 step에서 스크린샷과 이력을 보고 행동을 선택하며, task당 최대 8 actions를 사용한다.

---

## 5. 실험·결과

### 5.1 데이터·환경

- **데이터셋 또는 환경:** 16개의 Next.js 기반 mock GUI environment (기존에 있는 환경을 사용하면 업데이트로 비교군이 달라질 수도 있어서)
- **규모:** 601개 task
- **구성 방식:** Mockup 제작 → task 초기 상태 구성 → MLLM이 instruction/reference trace 생성 → 사람 수정·검증 → 재실행 검증
- **도메인:** news, e-commerce, video, messaging, document, design, maps, music, developer tools 등
- **재현성 관련 정보:** 실제 웹사이트 대신 controllable mock environment를 사용해 동일한 초기 상태와 interaction을 반복 재현한다.

---

### 5.2 실험 설정

- **Baseline:** Qwen2.5-VL-7B, Qwen3-VL-8B, GUI-Owl-1.5-8B
- **Commercial reference:** GPT-5.5
- **Ablation:** Oracle Reveal, SFT, SFT + GRPO
- **구현 / 평가 조건:** 모든 모델을 screenshot-only 조건에서 평가하고, task당 최대 8 actions를 허용한다. 사람 15명도 같은 조건에서 평가했다.

### 5.3 평가 지표

| 지표                      | 의미                                  | 방향 (방향대로 성능이 좋음) |
| ----------------------- | ----------------------------------- | ---------------- |
| Grounding Accuracy (GA) | 정해진 action budget 안에 올바른 타깃을 클릭한 비율 | ↑                |
| Action Cost (AC)        | 성공 또는 실패까지 사용한 평균 action 수          | ↓                |
| Optimal Ratio (OR)      | reference trajectory 대비 경로 효율성      | ↑                |
| Total Time (TT)         | task 해결에 걸린 시간                      | ↓                |

---

### 5.4 주요 결과

| 방법          | 핵심 지표: GA | 비고                   |
| ----------- | --------: | -------------------- |
| Human       |     94.6% | 사람 15명 평가            |
| GPT-5.5     |     79.4% | Commercial reference |
| GUI-Owl-1.5 |     31.6% | Open-source          |
| Qwen3-VL    |     30.8% | Open-source          |
| Qwen2.5-VL  |     22.3% | Open-source          |

#### 결과 해석

- 사람과 현재 open-source GUI 에이전트 사이에 큰 성능 격차가 있다.
- Movable Occlusion에서는 open-source 모델의 성공률이 1.7%에 그친 반면, Delayed Activation에서 Qwen3-VL은 95.7%를 기록했다.
- 따라서 모든 interaction이 동일하게 어려운 것이 아니라, 특정 action을 선택해야 하는 상황에서 성능 저하가 집중된다.
- 논문의 최종 주장은 현재 GUI VLM agent의 중요한 병목이 visible target localization뿐 아니라, 타깃을 visible하게 만들기 위한 interaction을 선택하고 실행하는 능력이라는 것이다. 향후 GUI agent 연구는 Visual Grounding과 함께 Visibility Recovery 및 Interaction Reasoning을 다뤄야 한다.

---

### 5.5 추가 분석

#### 무엇이 성능에 영향을 주는가?

- Oracle Reveal (타깃을 드러내주고, 마지막 클릭만 모델에게 시킴)에서 Qwen3-VL의 GA는 30.8%에서 81.9%로 올랐다. 타깃이 보인 뒤의 localization보다, 그 전에 필요한 interaction을 선택하는 과정이 주요 병목임을 시사한다.

- Validation 120 tasks에서 Qwen3-VL은 40.0%, SFT는 54.2%, SFT + GRPO는 59.2%를 기록했다. visibility-recovery action prior (타깃이 안보이는 상황에서 어떤 행동을 해야하는지에 대한 학습)를 학습하는 것이 성능 향상에 기여했다.

#### 실패 사례와 원인

- Baseline에서 DRAG가 필요한 실패 사례 59개 모두에서 모델은 DRAG를 사용하지 않았다.
- SCROLL과 MOVE도 자주 누락되어, 필요한 action을 알고 선택·실행하는 능력이 부족한 것으로 분석된다.

## 6. 한계·비판

- 실제 웹사이트가 아닌 mock GUI를 사용한다.
- Desktop 1440×900 환경과 screenshot-only 조건에 한정된다.
- Keyboard 입력, text entry, file operation을 다루지 않는다.
- 장기 workflow나 planning이 아닌 짧은 Reveal → Click 문제에 집중한다.
- SFT / GRPO 실험은 최적의 학습 방법을 주장하기보다 저자가 세운 가설이 맞는지 확인하려는 실험이다.


### 비판적으로 볼 점

클릭에 대한 문제에만 다룬 것 -> 키보드 제어나 파일 제어 등 여러 방식의 제어까지 실험하지는 않았음

---

## 7. 내 생각 / 연결점

### 후속 연구 아이디어

다른 tool 사용에 대한 실험 추가

병목이 생긴 부분의 최선의 해결 방안에 대한 실험 추가

### 관련 노트


## References

- Paper: [Reveal-and-Click: A Benchmark for VLM Agents under Hidden GUI Targets](https://openreview.net/pdf?id=zdfed8pwuk)
