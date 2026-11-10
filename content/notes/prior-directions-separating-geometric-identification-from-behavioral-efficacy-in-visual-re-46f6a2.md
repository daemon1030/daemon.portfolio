---
title: "Prior Directions: Separating Geometric Identification from Behavioral Efficacy in Visual Revision"
authors:
  - Weile Gong
  - Zijian Lu
  - Mingcai Chen
  - Yiping Zuo
  - Xin He
  - Weibei Fan
year: 2026
venue: "arXiv preprint"
paper_type: "Mechanistic Analysis + Representation Intervention"
status: reviewed
tags:
  - paper-review
  - vlm
  - representation-engineering
  - activation-steering
  - gui-grounding
paper_url: "https://arxiv.org/abs/2607.26913"
code_url: "https://github.com/phare111/prior-directions"
---

# Prior Directions: Separating Geometric Identification from Behavioral Efficacy in Visual Revision

## 1. 기본 정보

**Title**  
[Prior Directions: Separating Geometric Identification from Behavioral Efficacy in Visual Revision](https://arxiv.org/abs/2607.26913)

**Authors**  
Weile Gong, Zijian Lu, Mingcai Chen, Yiping Zuo, Xin He, Weibei Fan — Nanjing University of Posts and Telecommunications

**Venue / Year**  
arXiv preprint, 2026 (v2: 2026-09-26)

**논문 유형**  
Mechanistic Analysis + Representation Intervention

**한 줄 요약**  
이전 언어 맥락이 현재 시각 증거를 덮어쓰는 VLM의 visual lock-in을 통제된 GUI grounding 과제로 만들고, 반복되는 hidden-state 변화의 저차원 구조를 잘 식별하는 것과 실제 행동을 복구하는 intervention이 효과적인 것은 별개임을 보인다.

---

## 2. 배경·문제 정의

### 왜 이 연구를 했으며, 어떤 문제를 해결하는가?

- VLM은 instruction, 이전 관찰, memory 등 언어적 맥락과 현재 시각 입력을 결합한다. 시각 상태가 바뀌면 이전 언어 맥락은 오래된 정보가 될 수 있다.

- 선행 연구에서 VLM이 과거의 prior에 의존하는 문제가 관찰되었음 (Visual Lock-in 문제)

- Hidden State의 변화를 가장 잘 설명하는 Subspace가 실제 모델의 행동을 수정하는 데도 가장 효과적일지

- Geometric Identification (Hidden State의 변화를 얼마나 정확히 포착하는지)과 Behavioral Efficacy (해당 방향에 개입했을 때 실제 행동을 얼마나 효과적으로 수정하는지)로 구분해서 실험

- **입력 (Input)
	- GUI Screenshot: 현재 GUI 화면 이미지
	- Grounding Query: 화면에서 특정 요소의 위치를 찾도록 하는 질문
	- 4개 후보 영역(A~D): GUI 화면을 3×3 격자로 나눈 뒤 선택한 네 영역
	    - 실제 타깃 위치 1개
	    - 잘못된 과거 위치 1개
	    - 기타 오답 위치 2개
	- Verbal Cue: 이전 타깃 위치에 대한 언어 정보
	    - No-Cue: 추가 정보 없음
	    - Irrelevant-Cue: 관련 없는 텍스트
	    - Hypothesis-Cue: 과거 위치를 불확실하게 제시
	    - Fact-Cue: 과거 위치를 사실처럼 제시

- **출력 (Output)**
	① VLM의 직접 출력
	- 4개 후보 영역 중 하나(A, B, C, D)를 선택
	- 현재 GUI를 기준으로 정답 여부 평가
	
	② 연구 과정에서 측정하는 결과
	- 과거 정보에 따른 정답률 및 오답 방향 변화
	- 레이어별 Hidden State 변화 벡터
	- SVD로 추출한 Subspace의 변화 설명력
	- Hidden State에 Intervention을 적용한 후의 행동 수정 성능
    

- **가정 및 제약 (Assumptions & Constraints)
	- GUI Screenshot, Grounding Query, 4개 후보 영역은 고정하고 Verbal Cue만 변경
	- 이전 화면은 실제로 제공하지 않으며, 과거 위치는 인위적으로 설정한다.
	- Hidden State는 답변 생성 직전의 토큰 위치에서 추출한다.
	- 내부 표현 분석에는 주로 24~36번째 레이어를 사용한다.
	- SVD는 모델별·레이어별로 수행하며, 행동 수정에서는 모델 가중치를 변경하지 않는다.
	- 실제 GUI를 연속적으로 조작하는 것이 아니라 단일 화면의 위치 선택 문제를 다룬다.
    

- **기존 문제 설정과의 차이 (Novelty)**
	기존 연구: 이미지와 언어 정보가 충돌할 때 VLM의 정확도가 어떻게 달라지는지 분석하거나, 내부 표현을 수정해 오류를 완화한다.
	
	본 연구 : 
	- 차이를 이용해 저차원 Subspace를 추출함
	- 새로운 GUI에서도 Subspace가 내부 표현의 변화를 얼마나 설명하는지 검증함
	- Subspace를 이용해 실제 행동의 수정 효과를 비교함

### 검증할 가설

- 과거의 정보가 실제로 잘못된 판단을 유도하는지?
- prior 조건과 reference 조건의 paired hidden-state 차이에서 얻은 Prior Directions (내부 변화 벡터)는 새로운 GUI에서도 공통적으로 포착하는지?
- subspace가 모델의 잘못된 판단을 수정할 때도 좋은 결과가 나오는가?

---

## 3. 핵심 기여

### 이 논문이 새롭게 한 것

1. 서로 다른 GUI에서도 과거 정보에 의해 Hidden State가 변화하는 공통적인 방향(Prior Directions)이 존재하는지 분석함.
2. 내부 변화에서 설명력과 행동 수정의 효과가 비례하지 않음
3. 왜 행동 수정 효과는 비슷한지 원인 분석 (내부의 설명력이 다른 두 방법에서 실제 행동은 잘 수정된 이유)

---

## 4. 방법

### 4.1 전체 구조

연구진은 VLM이 잘못된 과거 정보(Stale Verbal Prior)에 의존하여 판단하는 현상을 재현하고, Hidden State의 공통 변화 방향을 찾아 실제 행동을 수정할 수 있는지 검증한다.

**전체 연구 흐름**
1. GUI 실험 데이터 구성: ScreenSpot-Pro의 GUI 화면을 3×3 영역으로 구분하고, 현재 정답·과거 위치·기타 오답 2개로 4지선다 문제를 생성한다.

2. Visual Lock-in 확인: 동일한 GUI에 서로 다른 언어 Cue를 제공하여 잘못된 과거 정보가 판단에 미치는 영향을 측정한다.
    
3. Hidden State 추출: Prior와 Reference 조건에서 답변 생성 직전의 Hidden State를 추출하고 변화 벡터(Δz)를 계산한다.
    
4. Prior Directions 추출: 여러 변화 벡터를 모아 SVD를 수행하고 주요 방향으로 구성된 Subspace를 생성한다.
    
5. Subspace 설명력 평가: 새로운 GUI에서 기존 Subspace가 Hidden State 변화 에너지를 얼마나 설명하는지 측정한다.
    
6. Activation Intervention: 과거 정보와 관련된 변화 성분을 Hidden State에서 일부 제거하여 행동이 수정되는지 검증한다.
    
7. 원인 분석: Matched와 Pairing-Permuted의 행동 수정 성능이 유사한 이유를 수정 벡터의 방향 성분으로 분석한다.

### 4.2 문제 설정 및 핵심 구성요소

| 구성 요소             | 내용                                                                    |
| ----------------- | --------------------------------------------------------------------- |
| **Input**         | 현재 GUI Screenshot, Grounding Query, 4개 후보 영역(A~D), 과거 위치에 대한 언어 Cue   |
| **Output**        | VLM이 선택한 후보 영역(A~D), Intervention 이후 선택 결과                            |
| **Model / Agent** | InternVL3.5-8B, MiniCPM-V-4.5, Qwen3-VL-8B, Holo2-8B                  |
| **Action Space**  | 4개 영역 중 하나를 선택하는 이산적 행동 공간                                            |
| **핵심 연산**         | Hidden State 차이 계산, SVD, Subspace Projection, Activation Intervention |
| **분석 대상**         | Layer 24~36의 답변 생성 직전 마지막 입력 토큰 Hidden State                          |

**데이터셋 및 실험 규모**

- ScreenSpot-Pro 기반 1,257개 GUI 문제를 구성하여 각 모델의 초기 행동을 평가한다.
- 내부 표현 분석에는 모델별 500개의 Prior/Reference 쌍을 사용한다.
- 5-Fold 평가 (데이터셋을 5개로 나누어서 하나의 세트를 검증으로 사용해 5번 반복한 것)를 통해 매번 400개로 Subspace를 구성하고 100개로 설명력을 검증한다.
- 행동 수정 실험에서는 별도의 400/100 분할을 사용하며, 네 모델에서 총 66개의 명확한 Prior-induced Failure (과거 정보 때문에 오답을 낸 사례)를 대상으로 평가한다.

### 4.3 핵심 아이디어

**① Prior Directions: 공통적인 Hidden State 변화 방향 추출**

동일한 GUI에서 과거 정보를 제공한 경우와 무관한 텍스트를 제공한 경우의 Hidden State 차이를 계산한다.

`Δz = z_prior − z_reference`

여러 GUI에서 얻은 Δz를 평균 중심화한 뒤 SVD를 수행하여 주요 방향들을 추출한다.

- 각 방향 벡터는 4,096차원이다. (4개의 모델 모두 hidden size가 4096임)
- 주요 분석에서는 32개 방향을 선택하여 32차원 Subspace를 구성한다.
- 이 Subspace가 새로운 GUI의 Hidden State 변화 에너지를 얼마나 포착하는지 평가한다.

**② Matched vs Pairing-Permuted**

Subspace를 만드는 두 방법을 비교한다.

- Matched: 동일한 GUI의 Prior/Reference Hidden State를 대응시켜 차이를 계산한다.
- Pairing-Permuted: 서로 다른 GUI의 Hidden State가 대응되도록 짝을 섞어서 차이를 계산한다.

두 방식에서 추출한 Subspace의 변화 설명력과 행동 수정 효과를 비교한다.

**③ Activation Intervention**

SVD로 발견한 Subspace에 해당하는 변화 성분을 Hidden State에서 일부 제거한다. (성능 개선이 되는지 확인하기)

`z_int = z_prior − λPΔz`

- `P`: Subspace로 투영하는 행렬 (= BB<sup>T</sup>)
- `Δz`: Prior와 Reference의 Hidden State 차이 (크기가 4096 * 1)
- `λ = 0.25`: 투영된 변화 성분의 25% 제거
- 행동 수정 실험에서는 16차원 Subspace를 사용한다.

이를 통해 실제 모델의 후보 영역 선택이 바뀌는지 확인한다.

**④ Realized Edit 방향 분석**

두 Subspace의 설명력은 다르지만 행동 수정 결과가 유사한 원인을 분석한다.

Pairing-Permuted의 Subspace를 사용해 PΔz의 값을 Matched의 Subspace에 투영함 (Aligned 성분)

겹치지 않는 나머지 성분도 구함 (Orthogonal)

두 성분의 크기를 동일한 기준으로 맞춘 후 각각 개입하여, 어느 방향이 행동 수정에 더 크게 기여하는지 측정한다.

### 4.4 학습 또는 추론 방식

**학습 데이터**

- GUI Screenshot과 Grounding Query
- 현재 타깃 위치와 잘못된 과거 위치
- 동일한 GUI에서 추출한 Prior/Reference Hidden State 쌍
- Subspace 구성용 데이터 400쌍, 검증용 데이터 100쌍

**Objective / Loss / Reward**

이 논문은 모델 자체를 Fine-tuning하지 않는다. 따라서 모델 가중치를 업데이트하기 위한 별도의 Supervised Loss나 Reward는 없다.

대신 SVD를 통해 **중심화된 Hidden State 변화 벡터들의 제곱 재구성 오차를 최소화하는 k차원 Subspace**를 구한다.

주요 평가 지표는 다음과 같다.

- **LCR (Lost-Correct Rate):** 원래 정답이었던 사례가 과거 정보에 의해 오답으로 바뀐 비율
    
- **DCR (Directed Capture Rate):** 오답으로 바뀐 사례 중 과거 위치를 선택한 비율
    
- **Captured Displacement Energy:** 새로운 GUI의 Hidden State 변화 에너지 중 Subspace가 포착한 비율
    
- **Answer Restoration:** Intervention을 통해 오답이 정답으로 수정된 사례 수
    
- **Logit Margin:** 정답 후보와 과거 위치 후보의 출력 Logit 차이
    
- **Edit Alignment:** 실제 수정 벡터가 Matched의 주요 방향과 얼마나 일치하는지
    

**추론 및 개입 절차**

1. 현재 GUI와 잘못된 과거 정보를 VLM에 입력한다.
    
2. Layer 24~36에서 마지막 입력 토큰의 Hidden State를 추출한다.
    
3. 같은 GUI의 Reference Hidden State와 비교해 Δz를 계산한다.
    
4. 앞서 SVD로 구한 Subspace에 Δz를 투영한다.
    
5. 투영된 변화 성분의 25%를 Hidden State에서 제거한다.
    
6. 수정된 Hidden State를 사용해 이후 계산을 진행하고 A~D 중 하나를 선택하도록 한다.
    
7. Intervention 전후의 정답 여부와 Logit Margin을 비교한다.
    

**중요한 제약:** Intervention에는 동일한 GUI의 Reference Hidden State가 필요하다. 따라서 이 방법은 별도 기준 상태 없이 동작하는 범용적인 실시간 오류 수정 기술이 아니라, 내부 메커니즘을 분석하기 위한 통제된 개입 실험이다.

---

## 5. 실험·결과

### 5.1 데이터·환경

- **데이터셋 또는 환경:** ScreenSpot-Pro 기반의 4-choice controlled conflict protocol
- **규모:** 원본은 5개 OS의 23개 전문 애플리케이션에서 수집된 1,581 tasks이며, 이를 변환해 1,257개 instance를 구성했다.
- **구성 방식:** 각 screenshot을 $3 \times 3$ grid로 나누고, 현재 target·합성된 과거 위치·2개 distractor를 후보로 선택한다. screenshot·query·후보는 유지한 채 cue wording만 바꾼다.
- **조건:** No-Cue, Irrelevant-Cue, Hypothesis-Cue, Fact-Cue와 7단계 verbal-certainty scan을 사용한다.
- **재현성 관련 정보:** instance당 cue 조건을 달리한 5,028 evaluations을 모델별로 수행하며, wording template 선택은 pair identifier와 condition으로 고정한다.

---

### 5.2 실험 설정

- **Models:** InternVL3.5-8B, MiniCPM-V-4.5, Qwen3-VL-8B, Holo2-8B
- **Geometry control:** Matched Prior Directions, Pairing-Permuted, rank-matched random subspace
- **Intervention control:** Matched removal, Pairing-Permuted removal, matched 방향 성분, orthogonal residual, norm-matched random removal
- **구현 / 평가 조건:** recurrence는 모델별 500쌍을 5-fold로 나누어 400쌍으로 구성하고 100쌍으로 held-out 평가한다. intervention은 별도 400/100 split의 66개 clean failure에서 rank 16, late layers 24–36, $λ=0.25$를 공통으로 사용한다.

### 5.3 평가 지표

| 지표                                                  | 의미                                                            | 방향  |
| --------------------------------------------------- | ------------------------------------------------------------- | --- |
| Lost-Correct Rate (LCR)                             | No-Cue에서 맞힌 판단이 cue 후 틀린 비율                                   | ↓   |
| Directed Capture Rate (DCR)                         | 틀린 판단 중 prior-consistent 위치로 향한 비율                            | ↓   |
| Held-out displacement capture ($C^{\mathrm{disp}}$) | 학습한 subspace가 보지 않은 prior-induced displacement energy를 포착한 비율 | ↑   |
| Restoration count                                   | intervention 뒤 시각적으로 올바른 답으로 복구한 clean failure 수              | ↑   |
| Correct-vs-locked logit margin 변화                   | 정답과 prior-consistent 오답 사이 margin의 변화                         | ↑   |

---

### 5.4 주요 결과

| 방법 / 결과                           |               핵심 지표 | 비고                                  |
| --------------------------------- | ------------------: | ----------------------------------- |
| Semantic cue의 LCR                 |          4.1%–33.5% | Irrelevant-Cue의 1.5%–3.7%보다 큼       |
| Semantic cue loss의 DCR            |             69%–99% | 대부분 prior-consistent 위치로 이동         |
| Matched Prior Directions, rank 32 | 49.7%–64.0% capture | 4개 모델의 held-out displacement energy |
| Pairing-Permuted, rank 32         | 38.3%–51.1% capture | matched보다 모든 rank·모델 비교에서 낮음        |
| Matched intervention              |          60 / 66 복구 | clean visual-lock-in failures       |
| Pairing-Permuted intervention     |          59 / 66 복구 | 기하학적 열세에도 행동 효과는 유사                 |
| Permuted edit의 matched-aligned 성분 |          59 / 66 복구 | orthogonal residual은 20 / 66        |

#### 결과 해석

- stale verbal prior는 고정된 시각 증거에도 모델의 정답을 과거 위치로 체계적으로 전환한다.
- matched correspondence는 일반화된 표현 변화를 식별하는 데 일관되게 유리하다. rank 32는 4,096차원 state의 0.78%만 사용하면서도 held-out 변화의 약 절반 이상을 포착한다.
- 그러나 Pairing-Permuted subspace도 실제 사례에서 matched 방향과 크게 정렬된 edit를 만들기 때문에, global subspace capture의 차이가 복구 성능의 차이로 그대로 이어지지 않는다.
- 논문의 최종 주장은 반복되는 prior-induced hidden-state 변화의 기하학을 가장 잘 식별하는 construction이, 특정 입력의 행동을 가장 고유하게 바꾸는 construction일 필요는 없다는 것이다. 표현 분석에서는 held-out recurrence로 global identification을, 실제 edit의 alignment와 component intervention으로 behavioral efficacy를 분리해 해석해야 한다.

---

### 5.5 추가 분석

#### 무엇이 성능에 영향을 주는가?

- matched construction은 4개 모델과 5개 rank의 총 20개 비교에서 모두 Pairing-Permuted보다 높은 held-out capture를 보였다. 3개 모델의 20개 permutation seed 재분석에서도 15개 model-rank setting 모두 matched advantage가 양수였다.
- global subspace overlap은 0.400–0.508이지만, 실제 Pairing-Permuted edit의 matched Prior Directions 정렬 비율은 0.656–0.851이었다. 전체 subspace 차이보다 실제 적용된 edit의 방향이 행동을 더 잘 설명한다.
- norm을 맞춘 random removal은 7 / 66만 복구했다. 따라서 단순 edit 크기가 아니라 방향성이 핵심이다.

#### 실패 사례와 원인

- matched removal은 모든 locked 상태를 없앴지만, 6 / 66은 다른 오답으로 이동했다. prior lock-in을 약화시키는 것과 시각적 정답을 완전히 복구하는 것은 다르다.
- 결론은 66개 clean failure, late layer 24–36, rank 16, $λ=0.25$, same-example reference라는 제한된 진단 조건에 대한 것이다.

## 6. 한계·비판

- 고정된 단일 screenshot과 합성된 stale verbal context를 사용하므로, 실제로 누적되는 memory나 순차 상호작용으로의 일반화는 검증하지 않았다.
- 4개 모델 계열과 표준화된 영어 prompt에 한정된다.
- recurrence와 shared orientation은 각 모델 내부에서 정의되며, 모델 간 또는 더 넓은 task로의 transfer는 미검증이다.
- intervention 효과는 66개 clean failure, 특정 reference, late layers, rank 16, $λ=0.25$에 조건부다.
- same-example counterfactual reference activation이 필요한 진단적 intervention이므로, 실제 배포 환경에서 그대로 사용할 수 있는 방법을 제안하는 것은 아니다.


### 비판적으로 볼 점

---

## 7. 내 생각 / 연결점

### 후속 연구 아이디어

### 관련 노트

- [[개인 연구/연구/VLM 추론 연구/연구 아이디어|연구 아이디어]]

## References

- Paper: [Prior Directions: Separating Geometric Identification from Behavioral Efficacy in Visual Revision](https://arxiv.org/abs/2607.26913)
- Code: [phare111/prior-directions](https://github.com/phare111/prior-directions)
