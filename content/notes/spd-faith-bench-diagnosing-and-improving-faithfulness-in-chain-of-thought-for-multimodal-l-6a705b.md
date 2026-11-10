---
title: "SPD-Faith Bench: Diagnosing and Improving Faithfulness in Chain-of-Thought for Multimodal Large Language Models"
authors:
  - Weijiang Lv
  - Yaoxuan Feng
  - Xiaobo Xia
  - Jiayu Wang
  - Yan Jing
  - Wenchao Chen
  - Bo Chen
year: 2026
venue: "arXiv preprint"
paper_type: "Benchmark + Mechanistic Analysis + Training-free Inference Method"
status: reviewed
tags:
  - paper-review
  - vlm
  - multimodal-reasoning
  - chain-of-thought
  - faithfulness
  - hallucination
paper_url: https://arxiv.org/html/2602.07833v1
code_url: https://github.com/Johanson-colab/SPD-Faith-Bench
---

# SPD-Faith Bench: Diagnosing and Improving Faithfulness in Chain-of-Thought for Multimodal Large Language Models

## 1. 기본 정보

**Title**  
[_SPD-Faith Bench: Diagnosing and Improving Faithfulness in Chain-of-Thought for Multimodal Large Language Models_](https://arxiv.org/html/2602.07833v1)

**Authors**  
Weijiang Lv*, Yaoxuan Feng*, Xiaobo Xia, Jiayu Wang — Xi’an Jiaotong University  
Yan Jing, Wenchao Chen, Bo Chen — Xidian University  
Bo Chen — National University of Singapore  
\* Equal contribution; Xiaobo Xia is the corresponding author.

**Venue / Year**  
arXiv preprint, 2026 (v1: 2026-02-08)

**논문 유형**  
Benchmark + Mechanistic Analysis + Training-free Inference Method

**한 줄 요약**  
이미지 쌍의 차이 찾기 문제로 MLLM의 CoT(Chain-of-Thought, 단계적 추론) 충실도(faithfulness, 설명이 실제 판단 근거를 충실히 반영하는 정도)를 진단하는 SPD-Faith Bench를 제안하고, 시각 정보와 텍스트 생성의 불일치를 줄이는 학습 없는 SAGE(See-Analyze-Generate Engine, 보고·분석·생성 엔진) 추론 방법을 제시한다.

---

## 2. 배경·문제 정의

### 왜 이 연구를 했으며, 어떤 문제를 해결하는가?

- CoT는 MLLM(Multimodal Large Language Model, 멀티모달 대규모 언어 모델)의 중간 판단을 드러내지만, 생성된 설명이 실제 시각 증거에 근거하는지는 별개의 문제다.
- 기존 멀티모달 충실도 연구는 주로 존재하지 않는 객체를 묘사하는 지각 환각(perceptual hallucination)에 초점을 두었고, 모델이 올바른 영역을 보면서도 잘못된 근거를 생성하는 추론 단계의 불충실성은 상대적으로 덜 평가했다.
- 저자들은 단일 이미지 질의가 언어적 사전지식에 의한 지름길을 허용할 수 있다고 보고, 두 이미지의 미세한 차이를 비교하게 하는 과제로 시각 증거 의존성을 높인다.

- **입력:** 자연 이미지 쌍과 차이를 묻는 질의
- **출력:** 차이의 개수, 변화 유형·객체 범주, 그리고 차이에 대한 텍스트 설명/CoT(단계별 추론)
- **가정 / 제약:** 차이는 색상 변경, 객체 제거, 위치 변경의 세 원자적 편집으로 한정하며, DRF (모델이 생성한 CoT 설명이 실제 이미지의 차이점과 일치하는지)와 CR (같은 이미지에 대해 질문을 다르게 해도 일관된 설명을 하는지)의 의미 판정에는 GPT-4o를 LLM-as-a-Judge(다른 모델의 답변을 평가를 모델로 함)로 사용한다.
- **기존 문제 설정과의 차이:** 단순한 정답 정확도나 캡션 유사도 대신, 차이를 빠짐없이 찾는지, 이미지의 정확한 대상과 연결하는지(grounding), 설명이 실제 이미지 근거에서 나왔는지를 나누어 측정한다.

> MLLM이 이미지 차이를 검출한 뒤 생성한 CoT는 실제 시각 증거와 논리적으로 일관되게 연결되는가?

---

## 3. 핵심 기여

### 이 논문이 새롭게 한 것

1. 미세한 이미지 쌍 비교를 이용해 언어 prior(이미지를 보기 전에 언어 패턴만으로 답을 짐작하는 경향)를 줄이고 멀티모달 CoT의 충실도를 평가하는 **SPD-Faith Bench**를 제안했다.

2. 전역 지각(global perception, 차이가 있는지와 개수를 전체적으로 파악하는 능력), 충실한 지각(faithful perception, 무엇이 어떻게 바뀌었는지 정확히 찾는 능력), 충실한 추론(faithful reasoning, 설명이 이미지 근거와 논리적으로 맞는 정도)의 세 층위와 여섯 지표(DS, DQR, TF1, CF1, CR, DRF)를 정의했다.

3. 12개 MLLM 평가와 내부 분석을 통해 perceptual blindness와 perception-reasoning dissociation을 구분하고, 시각 attention 감소와 residual stream(각 층을 거치며 이어지는 모델 내부 정보)의 변화가 이 현상과 연결된다고 분석했다.

4. 시각 attention(모델이 이미지의 어느 부분을 얼마나 참고하는지)·FFN(학습된 지식을 바탕으로 정보를 바꾸는 신경망 층) 정보 흐름·대조 디코딩(두 결과를 비교해 다음 단어를 고르는 방식)을 조절하는 학습 없는 **SAGE (See-Analyze-Generate Engine)** 를 제시했다.

---

## 4. 방법

### 4.1 전체 구조: 연구 전개 순서

**벤치마크 구축 → 기존 모델 평가 → 실패 유형·내부 원인 분석 → SAGE 설계 → 개선 효과 검증**의 흐름이다. 아래 순서는 논문 3–5의 전개와 근거 관계를 따른다. 실제 연구 작업의 날짜별 수행 순서는 논문에 제시되지 않는다.

1. **SPD-Faith Bench 구축:** 비교할 이미지 쌍과 사람이 검증한 정답을 만든다.
2. **평가 체계 정의 및 기존 모델 진단:** 세 평가 층위와 여섯 지표로 12개 MLLM을 평가한다.
3. **실패 원인 분석:** 지각적 맹목과 지각–추론 분리를 구분하고, attention 감소와 residual stream 변화를 분석한다.
4. **SAGE 설계:** 분석한 문제에 대응하도록 시각 attention, FFN 정보 흐름, 단어 생성을 조절한다.
5. **개선 효과 검증:** 같은 벤치마크의 전후 비교와 다른 평가 과제, 단계별 ablation으로 효과를 확인한다.

근거: 원문 3–5. SAGE는 벤치마크 자체를 수정하는 방법이 아니라, 그 벤치마크로 발견한 모델의 추론 문제를 완화하는 추론 시점 개입이다.

### 4.2 첫 단계: SPD-Faith Bench 구축

- **데이터셋 또는 환경:** SPD-Faith Bench; COCO 2017 기반 자연 이미지 쌍
- **규모:** 3,000쌍 — single-difference 2,000쌍, multi-difference 1,000쌍
- **구성 방식:** 이미지 속 객체 수를 기준으로 이미지 선별 → LLM의 편집 계획(본문 3.1은 GPT-4o, 부록 A.1은 Gemini-2.5-Pro로 표기하여 원문 내 불일치가 있음) → LaMa inpainting(지운 부분을 자연스럽게 채우는 기법)으로 하나씩 편집 → 사람이 품질을 확인하고 표준 차이 설명과 전체 장면 설명을 작성
- **Split(난이도 구분):** 차이가 하나인 쌍은 easy 10%, medium 50%, hard 40%이며, 객체 수와 차이 영역의 상대 크기로 난이도를 정한다. 여러 차이가 있는 쌍은 이미지당 2–5개 차이로 구성된다.
- **재현성 관련 정보:** DRF/CR의 의미 비교는 GPT-4o judge(모델 응답을 판정하는 언어 모델)를 사용한다.

### 4.3 평가 체계 정의

| 지표                                                         | 의미                                        | 방향  |
| ---------------------------------------------------------- | ----------------------------------------- | --- |
| DQR (Difference Quantity Recall, 차이 수를 정확히 맞춘 비율)          | 예측한 차이 수가 정답 수와 정확히 일치하는 비율               | ↑   |
| DS (Difference Sensitivity, 차이 수를 얼마나 가깝게 셌는지)             | 예측 차이 수와 정답 수의 차이로 계산한 점수                 | ↑   |
| TF1 (Type-Level F1, 변화 방식 분류 점수)                           | 색상·제거·위치 변경 중 어떤 변화인지 맞춘 정도               | ↑   |
| CF1 (Category-Level F1, 바뀐 객체 분류 점수)                       | 어떤 COCO 객체가 바뀌었는지 맞춘 정도                   | ↑   |
| CR (Consistency Ratio, 질문 표현이 달라도 설명이 일관된 정도)              | “같은가?”와 “다른가?”처럼 반대 형식의 질문에서 설명이 서로 맞는 정도 | ↑   |
| DRF (Difference Reasoning Faithfulness, 설명이 실제 차이에 근거한 정도) | 생성한 차이 설명이 정답 이미지 증거와 의미상 일치하는 비율         | ↑   |

### 4.4 기존 12개 MLLM 평가: 어떤 문제가 드러났는가?

- **Baseline:** 12개 MLLM — Gemini-2.5-Pro, GPT-4o, Claude-4.5-Haiku, GLM-4.5V, Qwen3-VL-235B-A22B, Qwen3-VL-32B, Qwen2.5-VL-72B/7B, DeepSeek-VL2, InternVL2.5-38B/8B, MiniCPM-V-2.6

| 방법 / 조건                             |                        핵심 지표 | 비고                                                  |
| ----------------------------------- | ---------------------------: | --------------------------------------------------- |
| GLM-4.5V, SPD-Faith Bench           |           DS 92.5 / DRF 58.3 | 차이를 잘 찾았더라도 약 42%의 설명 단계는 이미지 근거와 완전히 맞지 않았다는 저자 해석 |
| GPT-4o, single-difference           |  모순 비율: easy 5.0 → hard 22.8 | 시각 차이가 작고 복잡해질수록 반대 형식 질문의 답변 간 모순이 증가              |
| Claude-4.5-Haiku, single-difference | 모순 비율: easy 16.5 → hard 37.5 | 같은 경향이 더 크게 나타남                                     |

#### 벤치마크 평가의 결과 해석

- 차이 검출 성능(DS)이 높다고 해서 CoT 충실도(DRF)도 높지는 않았다. 저자들은 이를 “seeing but lying(차이는 보지만 설명은 다르게 하는 현상)”으로 해석한다.
- 상용 모델은 어려운 single-difference(차이가 하나지만 찾기 어려운) 사례에서 모순 비율이 높아지는 경향을 보였다. 논문은 시각 증거가 약할 때 질문의 표현과 언어적 사전지식(linguistic prior)이 판단에 더 큰 영향을 주기 때문이라고 설명한다.

### 4.5 실패 유형과 내부 원인 분석

#### 관찰한 두 실패 유형

- **Perceptual blindness(차이를 제대로 보지 못함):** 관련 차이 영역의 attention이 낮아, 모델이 이미지 증거 대신 추측 또는 언어 prior로 답하면서 논리적 모순이 생긴다.
- **Perception-reasoning dissociation(본 내용과 설명이 어긋남):** attention은 관련 영역을 가리키지만, 생성된 설명은 실제 변화와 다르다. 예를 들어 차이는 찾았지만 색상 변화를 위치 변화로 설명하는 경우다.

#### attention과 residual stream 분석

- attention 분석에서 Qwen2.5-VL은 얕은 층에서 system prompt(기본 지시문)에 attention이 과도하게 배분되고, 답변을 만들수록 이미지 토큰 attention이 더 줄어드는 패턴을 보였다.
- residual stream(각 층을 지나는 동안 이어지는 내부 정보) 분석에서, 증거에 충실하지 않은 사례는 깊은 층에서 반대 형식 질문에 대한 hidden state(모델 내부 표현)의 cosine similarity(두 표현이 얼마나 비슷한지 나타내는 값)가 더 크게 떨어졌다. 세부 층 수준에서는 MHA보다 FFN transition(FFN을 통과하며 바뀌는 과정)에서 이 차이가 더 컸다.
- 텍스트·이미지 perturbation(입력을 일부러 바꿔 반응을 보는 실험)에서 저자들은 큰 상용 모델이 시각적으로 확신하기 어려울 때 구조화된 text hint(답을 유도하는 문구)에 특히 민감하며, 이미지를 다시 확인하기보다 언어의 다음 단어 예측 경향에 의존할 수 있다고 보고한다.

근거: 원문 4 및 부록 C–D. 이 분석을 바탕으로 다음 SAGE 개입을 설계한다.

### 4.6 분석 결과에 따른 SAGE 설계

| 구성 요소         | 내용                                                                                              |
| ------------- | ----------------------------------------------------------------------------------------------- |
| Input         | 자연 이미지 쌍, 차이를 묻는 질문, 모델이 앞서 답한 차이 수                                                             |
| Output        | 차이 수, 변화 유형·객체 범주, 이미지 근거를 설명하는 CoT(단계별 추론) 응답                                                  |
| Model / Agent | 상용 모델(proprietary model)과 공개 모델(open-source model) 12종; SAGE 평가는 LLaVA-1.5-7B와 Qwen2.5-VL-7B 기반 |
| 핵심 구성         | SPD-Faith Bench의 단계별 평가와 SAGE의 See–Analyze–Generate(보고·분석·생성) 조정                                |

- **SAGE — See:** 얕은 층에서는 이미지 토큰(이미지를 잘게 나눠 모델에 넣는 단위)에 더 주의를 주고, system prompt(모델의 기본 지시문)에는 덜 주의를 준다. 깊은 층에서는 답변이 길어지며 이미지 attention이 줄어드는 정도에 따라 보강량을 조절한다.
- **SAGE — Analyze:** MHA(Multi-Head Attention, 여러 관점에서 입력의 관계를 살피는 층)와 FFN의 residual update(각 층이 기존 정보에 더하는 변화량) 사이 KL divergence(두 정보 분포가 얼마나 다른지 나타내는 값)가 임계값을 넘으면, FFN 변화량에 $\beta=0.9$를 곱해 모델의 기존 지식(parametric prior)이 이미지 정보를 덮는 일을 줄인다.
- **SAGE — Generate:** visual attention map과 TAM(Token Activation Map, 특정 단어 생성에 영향을 준 이미지 위치를 나타낸 지도)의 공통 중요 영역을 가린 보조 이미지를 만들고, 원본과 보조 이미지의 logit(다음 단어가 선택되기 전의 점수) 차이를 이용한 contrastive decoding(두 점수를 비교해 단어를 고르는 방식)으로 이미지에 실제로 의존하는 단어를 강화한다.

#### 분석 결과 → SAGE 대응 관계

| 분석에서 관찰한 문제                                                     | 저자들의 가설                                  | SAGE의 대응 단계                                           |
| --------------------------------------------------------------- | ---------------------------------------- | ----------------------------------------------------- |
| attention map이 실제 차이 영역을 충분히 보지 못하고, 생성이 길수록 이미지 attention이 감소함 | 시각 증거가 답변 생성 과정에서 약해져 모델이 이미지 대신 추측에 의존함 | **See:** 시각 토큰 attention을 보강해 이미지 정보를 유지              |
| MHA와 FFN의 변화량이 크게 어긋나고, 특히 FFN에서 내부 표현 변화가 큼                    | FFN의 기존 지식이 MHA가 전달한 이미지 정보를 덮을 수 있음     | **Analyze:** 두 변화량의 차이가 큰 경우 FFN 영향을 줄임               |
| attention map은 차이 영역을 보지만, TAM과 최종 설명은 다른 속성·객체를 가리킴            | 모델이 본 이미지 정보와 생성한 설명 사이에 연결이 끊어질 수 있음    | **Generate:** 두 map이 함께 중요하다고 한 영역을 이용해 이미지 의존 단어를 강화 |


#### 학습 또는 추론 방식

- **추가 학습:** SAGE는 학습 없이 답변 생성 시점(test-time)에 적용한다. 앞서 구축한 SPD-Faith Bench는 진단과 효과 검증에 사용한다.
- **Objective / Loss / Reward:** 별도 학습 목표나 보상 함수는 없다. 답변을 만들 때 attention 조절, MHA–FFN 변화량의 차이, 원본/마스크 이미지의 다음 단어 점수 차이를 사용한다.
- **추론 절차:** (1) 이미지에 대한 attention을 높이고, (2) 이미지 정보와 FFN 정보가 크게 충돌하면 FFN의 영향을 줄이고, (3) 원본 이미지와 일부를 가린 이미지의 결과를 비교해 다음 단어를 고른다.

### 4.7 SAGE 상세: 어디를 어떻게 바꾸는가?

SAGE는 모델 가중치(학습으로 정해진 숫자)를 다시 학습하지 않는다. 대신 **답변의 단어 하나를 만들 때마다, 각 Transformer layer(문장을 처리하는 모델의 반복 블록)에서 계산 과정을 바꾼다.** 즉, fine-tuning(추가 학습)이 아니라 답변 생성 시점(test-time inference)에만 개입하는 방법이다.

| 단계                       | 개입 지점                                                      | 계산                                         | 의도                          |
| ------------------------ | ---------------------------------------------------------- | ------------------------------------------ | --------------------------- |
| Stage I — See(보기)        | attention matrix(어디에 주목하는지 나타내는 표) $\mathbf{A}^{(\ell)}_t$ | 이미지 토큰 attention을 높이고 기본 지시문 attention은 낮춤 | 답변이 길어져도 이미지 정보를 계속 참고하게 함  |
| Stage II — Analyze(분석)   | MHA/FFN residual update(각 층이 더하는 변화량)                      | 두 변화량의 차이가 임계값보다 크면 FFN 변화량을 $\beta$배로 줄임  | 모델의 기존 지식이 이미지 정보를 덮는 일을 줄임 |
| Stage III — Generate(생성) | next-token logits(다음 단어의 선택 전 점수)                          | 중요 이미지 영역을 가린 보조 경로와 원본 경로의 점수를 비교         | 이미지에 실제로 의존하는 단어의 확률을 높임    |

#### Stage I — Dynamic Visual Routing (See, 이미지 정보를 더 보게 하기)

얕은 층($\ell<\ell_s$)에서는 이미지, 기본 지시문, 사용자 질문에 주는 attention을 다음과 같이 조절한다.

$$
\mathbf{A}^{(\ell)}_t \leftarrow (1+\alpha_0)\mathbf{A}^{\mathrm{vis}}_t
+ (1-\alpha_0)\mathbf{A}^{\mathrm{sys}}_t
+ \mathbf{A}^{\mathrm{prompt}}_t.
$$

깊은 층에서는 현재 이미지 attention 평균 $\mu_t$와 직전 평균 $\mu_{t-1}$로 감소율 $\delta_t=(\mu_t-\mu_{t-1})/\mu_{t-1}$를 구한다. 그 후 $\alpha^{(\ell)}_t=\alpha_0+f(\delta_t)$로 보강량을 정한다. 즉, 이미지 attention이 더 빠르게 줄수록 더 강하게 보강한다.

#### Stage II — Information Flow Rectification (Analyze, 이미지 정보와 기존 지식의 충돌 줄이기)

각 층에서 MHA와 FFN이 기존 정보에 더하는 변화량을 각각 $\Delta^{(\ell)}_{attn}$, $\Delta^{(\ell)}_{ffn}$로 두고, 두 변화량 분포의 KL divergence를 계산한다. $D^{(\ell)}_{KL}>\tau$이면 다음의 일반적인 업데이트

$$
\mathbf{h}_{\ell+1}=\mathbf{h}_{\ell+1/2}+\Delta^{(\ell)}_{ffn}
$$

대신

$$
\mathbf{h}_{\ell+1}=\mathbf{h}_{\ell+1/2}+\beta\Delta^{(\ell)}_{ffn}
$$

를 사용한다. 저자들은 큰 divergence가 FFN이 MHA가 전달한 이미지 문맥과 다른 방향으로 hidden state(각 층을 거치며 바뀌는 내부 표현)를 바꾸는 신호라고 해석한다. $\beta<1$은 FFN을 없애는 것이 아니라, FFN의 영향을 조금 줄이는 계수다.

#### Stage III — Visual-Anchored Generation (Generate, 이미지 근거에 맞춰 단어 고르기)

attention map에서 중요도가 높은 top-$k$ 영역 $\Omega_A$와 TAM에서 중요도가 높은 top-$k$ 영역 $\Omega_T$가 겹치는 부분으로 mask(이미지의 일부를 가리는 표) $\mathbf{M}$을 만든다. 원본 이미지 $I$와 해당 부분을 가린 보조 이미지 $I\odot(1-\mathbf{M})$에서 각각 다음 단어 점수 $\mathbf{L}_{main}$, $\mathbf{L}_{aux}$를 얻고,

$$
\mathbf{L}_{final}=\mathbf{L}_{main}
+\eta\,\mathrm{ReLU}(\mathbf{L}_{main}-\mathbf{L}_{aux})
$$

로 다음 단어의 점수를 만든다. 이미지 일부를 가렸을 때 점수가 낮아지는 단어만 ReLU(음수는 0으로 만드는 함수)를 통과한다. 따라서 논문은 이 항이 해당 이미지 영역을 실제로 참고한 단어를 골라 강화한다고 설명한다. 이 단계는 원본 이미지 외에 가린 이미지를 한 번 더 모델에 넣어야 한다.

#### 논문에 보고된 설정값과 미공개 설정

| 항목                              | 보고된 값 / 상태                        |
| ------------------------------- | --------------------------------- |
| 이미지 attention 기본 보강값 $\alpha_0$ | 0.1                               |
| FFN 억제 계수 $\beta$               | 0.9                               |
| 대조 디코딩 가중치 $\eta$               | 0.5                               |
| 얕은/깊은 층 경계 $\ell_s$             | 본문·부록 알고리즘에는 기호로만 제시되고 값은 확인하지 못함 |
| KL divergence 임계값 $\tau$        | 본문·부록 알고리즘에는 기호로만 제시되고 값은 확인하지 못함 |
| 중요 영역 수 $k$ 및 감소율 함수 $f$        | 본문·부록 알고리즘에는 기호로만 제시되고 값은 확인하지 못함 |

#### 구현 흐름 (논문 Algorithm 1 요약)

1. 이미지 $I$, 질문 $Q$, 지금까지 만든 답변을 넣어 다음 단어를 위한 attention과 각 층의 내부 표현을 계산한다.
2. 모든 층에 Stage I를 적용한 뒤, 같은 생성 단계의 모든 층에 Stage II를 적용한다.
3. attention map과 TAM으로 mask를 만들고, 원본/보조 이미지의 다음 단어 점수를 비교해 Stage III를 적용한다.
4. 조정된 점수 $\mathbf{L}_{final}$에서 다음 단어를 고르고, EOS(답변 종료 토큰)가 나올 때까지 반복한다.

---

## 5. 실험·결과: SAGE로 개선했는가?

### 5.1 개선 효과 검증 환경 및 비교 설정

SPD-Faith Bench에서 추론 충실도 개선을 확인하고, MME·CHAIR 및 부록의 POPE 평가로 지각 성능과 환각 완화 효과를 확인한다. 벤치마크 구축과 기존 모델 진단은 앞의 4.2–4.5에 정리했다.

- **Ablation(구성요소를 하나씩 더해 보는 실험) / 비교:** Qwen2.5-VL-7B에서 Greedy(기본 단일 생성), VCD, SC(self-consistency, 여러 답변의 일치도를 이용하는 방식), SR(self-refine, 모델이 자기 답변을 다시 고치는 방식), API, Zoom-Refine, SAGE를 비교했다. LLaVA-1.5-7B 및 Qwen2-VL-7B에서는 MME(멀티모달 평가 벤치마크)의 기존 환각 완화법과 SAGE를 비교했다.
- **구현 / 평가 조건:** SAGE의 주 보고 하이퍼파라미터(동작 강도를 정하는 값)는 $\alpha=0.1$, $\beta=0.9$, $\eta=0.5$이다.

### 5.2 주요 개선 결과

| 방법 / 조건                    |                                 핵심 지표 | 비고                                     |
| -------------------------- | ------------------------------------: | -------------------------------------- |
| Qwen2.5-VL-7B + Greedy     |                    CR 38.2 / DRF 29.5 | SAGE 비교 기준선                            |
| Qwen2.5-VL-7B + SAGE       |                    CR 43.8 / DRF 33.7 | Greedy 대비 각각 +5.6, +4.2                |
| LLaVA-1.5-7B + SAGE, CHAIR | $C_S$ 42.3 / $C_I$ 12.7 / Recall 81.8 | 같은 기반 모델의 Original은 51.0 / 15.2 / 75.2 |

#### 결과 해석

- SAGE는 Qwen2.5-VL-7B의 SPD-Faith Bench에서 CR과 DRF를 각각 5.6, 4.2포인트 높였고, LLaVA-1.5-7B의 CHAIR(객체 환각 평가 지표)도 개선했다. 이는 이미지 attention, 내부 정보 흐름, 단어 생성의 세 조정이 함께 도움이 된다는 근거다.

근거: 원문 5.2, 표 5–6. : 위 CR은 Consistency Ratio(일관성 비율, ↑)이며, 앞의 single-difference 진단에서 사용한 모순 비율(↓)과 구분한다.

### 5.3 단계별 ablation: 각 개입이 도움이 되는가?

Qwen2.5-VL-7B에서 수행한 단계별 ablation(단계를 하나씩 더하는 실험)은 세 단계가 차례대로 도움이 됨을 보여 준다.

| 설정                                |   DS |  DQR |  TF1 |  CF1 |   CR |  DRF |
| --------------------------------- | ---: | ---: | ---: | ---: | ---: | ---: |
| Baseline                          | 42.8 | 65.0 | 51.6 | 38.3 | 38.2 | 29.5 |
| + See                             | 45.2 | 65.5 | 53.2 | 37.2 | 39.1 | 30.5 |
| + See + Analyze                   | 45.4 | 66.3 | 54.8 | 41.4 | 40.3 | 30.9 |
| + See + Analyze + Generate (SAGE) | 46.2 | 67.2 | 55.4 | 42.1 | 43.8 | 33.7 |

- **See만 적용:** DS, DQR, TF1, CR, DRF는 개선됐지만 CF1은 38.3에서 37.2로 낮아졌다. 즉, 이미지 attention을 높이는 것만으로 바뀐 객체를 정확히 맞히는 능력까지 항상 좋아지지는 않았다.
- **Analyze 추가:** CF1이 41.4로 회복되고 CR/DRF도 추가 개선됐다.
- **Generate 추가:** CR은 43.8, DRF는 33.7로 가장 크게 상승했다. 이 실험에서는 마지막 대조 디코딩 단계가 설명이 실제 이미지에 근거하는 정도를 가장 크게 높였다.

### 5.4 하이퍼파라미터 민감도

하이퍼파라미터 민감도에서 저자들이 선택한 값은 모두 중간 강도의 개입이다.

| 파라미터 | 비교한 값 | 선택값 | 선택 근거 |
|---|---|---:|---|
| $\alpha_0$ | 0, 0.05, 0.1, 0.15, 0.2 | 0.1 | POPE에서 Accuracy 86.1, F1 86.2로 최고 |
| $\beta$ | 1.0, 0.9, 0.8, 0.7, 0.6 | 0.9 | MME score 1520.67로 최고; 더 강한 FFN 억제는 성능 하락 |
| $\eta$ | 0, 0.25, 0.5, 0.75, 1.0 | 0.5 | SPD-Faith Bench에서 CR 43.8, DRF 33.7로 최고 |

근거: [원문 부록 E.3–E.4, 표 11–14](https://arxiv.org/html/2602.07833v1).

---

## 6. 한계·비판

### 논문의 한계

- 원문의 Limitations 절은 이미지 차이 설명 과제에 한정된 평가와 SAGE 적용 시 추론 단계의 아키텍처 조정이 필요하다는 제약을 명시한다. 벤치마크는 COCO 2017 자연 장면과 세 편집 유형으로 구성된다.
- 충실한 추론 지표인 CR과 DRF는 GPT-4o judge(응답의 의미가 맞는지 판정하는 모델)에 의존한다.
- SAGE의 주된 충실도 비교는 Qwen2.5-VL-7B에서 제시됐고, 내부 attention·residual stream 분석도 Qwen2.5-VL을 중심으로 보고됐다.
- 공개 저장소는 벤치마크 생성·평가·mechanistic analysis(모델 내부 작동을 살피는 분석) 모듈과 TAM demo를 제공하지만, 저장소 최상위 구조에는 SAGE를 처음부터 끝까지 실행하는 추론 모듈이 따로 보이지 않는다. 따라서 $\ell_s$, $\tau$, $k$, $f$를 포함해 같은 SAGE를 재현하려면 논문의 Algorithm 1을 실제 코드 수준으로 더 구체화할 정보가 필요하다.

### 비판적으로 볼 점

- 마스킹을 하는 비용이 크게 발생함 -> 실제로 쓰이기에는 비용이 너무 큰 단점이 있음 -> See, Analyze만 사용하는 것에서 어떻게 해야 비용을 줄일지 생각해봐야할듯
- 마스킹을 한 방법에 대한 것이 나와있지 않음 (이미지를 마스킹을 했다는 것인지, 원본 이미지의 임베딩을 0으로 바꾸는지, 이미지 픽셀을 바꿨다면 어떤 색으로 바꿨는지)

---

## 7. 내 생각 / 연결점

### 후속 연구 아이디어


### 관련 노트

- [[Prior Directions 논문]]

## References

- Paper: [SPD-Faith Bench: Diagnosing and Improving Faithfulness in Chain-of-Thought for Multimodal Large Language Models](https://arxiv.org/html/2602.07833v1)
- Code: [Johanson-colab/SPD-Faith-Bench](https://github.com/Johanson-colab/SPD-Faith-Bench)

