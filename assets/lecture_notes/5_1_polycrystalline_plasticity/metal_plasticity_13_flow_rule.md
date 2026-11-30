---
layout: distill
title: 소성 유동법칙
description: 연관 유동법칙, 결정슬립, 소성일과 등가소성변형률
target: 대학원
permalink:
featured: true
prerequisite: 소성 항복, 선형 탄성
toc: false

mermaid:
  enabled: true
  zoomable: true
typograms: true
hidden: true
tabs: true
tikzjax: true
authors:
  - name: Youngung Jeong
    url: "https://youngung.github.io/"
    affiliations:
      name: Changwon National University
---

**목차**

* TOC
{:toc}

# 1. 영구 변형 (permanent deformation)

[12장](/assets/lecture_notes/5_1_polycrystalline_plasticity/metal_plasticity_12_plastic_yield.md)의 항복조건은
탄성 영역의 경계를 정한다. 이 장에서는 항복점에서 소성변형률이 어느 방향으로 얼마나 증가하는지 살펴보고,
이를 결정립에서 여러 슬립계가 만드는 소성변형과 연결한다.

아래는 경화가 없는 일축 탄소성 재료의 응력–변형률 곡선이다.
처음에는 기울기 $E$를 따라 응력이 증가하다가 $\sigma^Y$에 도달하면 일정한 응력에서 변형이 계속된다.
제하하면 탄성분은 회복되고, 응력이 0이 된 뒤에도 그림의 $\varepsilon_P$만큼 소성변형률이 남는다.

<img src="https://youngung.github.io/assets/lecture_notes/3_1_metal_plasticity/elasto-plastic.jpeg" alt="완전소성 재료의 일축 응력–변형률 곡선. 제하 후 남는 소성변형률을 표시한 그림." width="400" style="max-width: 100%; height: auto;" />

# 2. 변형률 분해

미소변형률을 가정하면, 소성변형이 시작된 뒤에도 존재하는 탄성분과 영구적으로 남는 소성분을 더해
전체 변형률을 구한다. 증분 또는 시간 변화율에도 같은 가산분해를 적용한다.

$$
\boldsymbol\varepsilon
=\boldsymbol\varepsilon^{el}+\boldsymbol\varepsilon^{pl},
\qquad
d\boldsymbol\varepsilon
=d\boldsymbol\varepsilon^{el}+d\boldsymbol\varepsilon^{pl}.
$$

변형률 증분이 주어진 계산에서는 유동법칙으로 소성분을 정하고,
전체 증분에서 그 값을 빼서 탄성분을 얻는다.

# 3. Hooke 법칙

응력은 탄성변형률에 Hooke 법칙으로 연결된다.
탄성계수 텐서 $\boldsymbol E$가 일정하면 응력 증분에도 같은 관계가 성립한다.

$$
\boldsymbol\sigma=\boldsymbol E:\boldsymbol\varepsilon^{el},
\qquad
d\boldsymbol\sigma
=\boldsymbol E:(d\boldsymbol\varepsilon-d\boldsymbol\varepsilon^{pl}).
$$

일축에서 $E=200\,\mathrm{GPa}$, $\sigma=250\,\mathrm{MPa}$,
$\varepsilon=0.006$이면 $\varepsilon^{el}=\sigma/E=0.00125$이고
$\varepsilon^{pl}=0.006-0.00125=0.00475$이다. 탄성적으로 완전히 제하하면
$0.00125$가 회복되고 $0.00475$가 남는다.

# 4. 유동법칙 (flow rule)

유동법칙은 현재 응력 상태에서 소성변형률 증분을 정하는 관계다.
연관 유동법칙에서는 항복함수 $f$의 응력에 대한 기울기가 방향을 정하고,
소성승수 증분 $d\lambda$가 그 방향으로 발생하는 소성변형의 크기를 조절한다.
주응력 좌표에서는 $d\varepsilon_i^{pl}=d\lambda\,\partial f/\partial\sigma_i$로 쓸 수 있다.

## 4.1. 연관 유동법칙과 항복면의 법선방향

일반적인 유동법칙은 소성 포텐셜 $g$를 사용하여

$$
d\boldsymbol\varepsilon^{pl}
=d\lambda\frac{\partial g}{\partial\boldsymbol\sigma}
$$

로 쓴다. $g=f$이면 **연관 유동법칙**(associated flow rule), $g\ne f$이면
비연관 유동법칙이다. 연관 유동법칙에서
$\partial f/\partial\boldsymbol\sigma$는 항복면 $f=0$에 수직이며 바깥쪽을 향하는
법선방향이다. 따라서 소성변형률 증분의 방향은 현재 응력점에서 항복면의
바깥쪽 법선방향으로 정해진다.

![평면응력 주응력 공간의 von Mises 항복면과 일축 인장, 평면변형, 등2축 인장, 순수전단 상태에서 항복면에 수직인 바깥쪽을 가리키는 소성변형률 증분 방향](/assets/img/lecture_notes/metal_plasticity/flow_rule_normality.png){: style="width: 1000px; max-width: 100%; height: auto;"}

그림은 응력공간 위에 소성변형률 증분의 **방향**을 겹쳐 나타낸 것이다.
두 물리량의 단위가 같다는 뜻은 아니다. $d\lambda$는 이 방향으로 발생하는
소성변형률 증분의 크기를 정한다.

## 4.2. 소성 적재조건

속도 비의존 소성모델은 Kuhn–Tucker 상보조건

$$
f\leq0,\qquad d\lambda\geq0,\qquad f\,d\lambda=0
$$

을 만족한다. 항복면 내부에서는 $f<0$이므로 $d\lambda=0$이고, 항복면 위에서는
하중 방향에 따라 소성적재 또는 탄성제하가 가능하다. 소성적재 중에는 갱신된 응력이
항복면 위에 머물도록 일관성 조건 $df=0$을 함께 적용한다.

![파란 실선 화살표는 P, Q, R에서의 응력 증분, 빨간 점선 화살표는 Q와 일축 인장점 A에서의 소성변형률 증분을 나타낸다.](/assets/img/lecture_notes/metal_plasticity/flow_rule_loading_conditions.png){: style="width: 1000px; max-width: 100%; height: auto;"}

파란 실선 화살표는 응력 증분 $d\boldsymbol\sigma$, 빨간 점선 화살표는 소성변형률 증분 $d\boldsymbol\varepsilon^{pl}$의 방향이다.
그림처럼 항복면이 고정되어 있으면, 소성변형이 진행되는 점 $Q$에서 응력 증분은 항복면의 접선 방향이고
연관 유동에 따른 소성변형률 증분은 바깥쪽 법선 방향이다.
점 $P$와 $R$에서는 소성변형률 증분이 0이다.

즉, $f=0$이라는 사실만으로 $d\lambda>0$이라고 단정할 수 없다. 점 $R$처럼
항복면에서 안쪽으로 제하하면 $d\lambda=0$인 탄성응답이 가능하다.


**일축 인장점 $A$에서의 횡방향 수축.** 방향 1로만 당기고 옆면이 자유로우면,
항복 시 주응력은 $(\sigma_1,\sigma_2,\sigma_3)=(\sigma^Y,0,0)$이다.
그림처럼 항복면을 고정한 완전소성 모델에서는 일축 인장 변형을 계속 가해도 응력이 이 점에 머무르므로
$d\boldsymbol\sigma=0$이지만, $d\lambda>0$이어서 소성변형은 계속된다.

von Mises 연관 유동에서 소성변형률 증분의 방향은 평균응력을 뺀 편차응력이 정한다.
이때 평균응력이 $\sigma^Y/3$이므로 편차응력의 주성분은
$(2\sigma^Y/3,-\sigma^Y/3,-\sigma^Y/3)$이고, 따라서

$$
(d\varepsilon_1^{pl},d\varepsilon_2^{pl},d\varepsilon_3^{pl})
= d\lambda\,(1,-\tfrac12,-\tfrac12).
$$

방향 1로 늘어날 때 두 횡방향은 대칭이므로 같은 양만큼 줄어든다.
각 횡방향 수축량이 축방향 신장량의 절반이어서 세 소성변형률 증분의 합은 0이고,
소성변형으로 인한 체적 변화도 0이다.
그림의 빨간 점선은 방향 1의 신장과 방향 2의 수축을 보여 준다.
그림의 두 축에 포함되지 않은 방향 3에서도 방향 2와 같은 수축이 생긴다.

**3차원 주응력 공간에서 본 네 응력점.** 아래 그림의 주황색 타원은 von Mises 항복 원통과
$\sigma_3=0$ 평면의 교선이다. 위 평면 그림의 $P$, $Q$, $R$, $A$를 이 단면에 그대로 표시했다.

![von Mises 항복 원통과 평면응력 단면의 네 응력점. 파란 실선은 P, Q, R에서의 응력 증분이고 빨간 점선은 Q와 A에서의 소성변형률 증분이다.](/assets/img/lecture_notes/metal_plasticity/flow_rule_loading_conditions_3d.png){: style="width: 800px; max-width: 100%; height: auto;"}

- **$P$와 $R$.** $P$는 원통 내부에서 탄성적으로 움직이고, $R$은 항복면에서 원통 안쪽으로 제하한다. 두 점 모두 소성변형률 증분은 0이다.
- **$Q$.** 항복면이 고정된 경우, 파란 화살표는 타원의 접선 방향 $(-1,1,0)$을 가리킨다. 빨간 화살표는 원통의 바깥쪽 법선 방향 $(1,1,-2)$을 가리킨다. 평면 내 두 방향으로 늘어나고 두께 방향으로 줄어든다.
- **$A$.** 응력 증분은 0이고, 빨간 화살표는 원통의 바깥쪽 법선 방향 $(2,-1,-1)$을 가리킨다. 인장 방향으로 늘어나면서 두 횡방향으로 수축한다.

파란 화살표는 모두 $d\sigma_3=0$인 평면 안에 있다.
빨간 화살표는 소성변형률 증분의 **방향**을 같은 좌표축에 겹쳐 그린 것으로,
$Q$와 $A$에서 모두 $d\varepsilon_3^{pl}<0$이다.
즉 두께 방향 응력이 0인 평면응력 상태에서도 두께 방향의 소성변형은 생길 수 있다.

아래 회전 그림에서는 네 응력점과 화살표를 고정하고 보는 방향만 바꾼다.
주황색 평면응력 단면과 비교하면 파란 실선은 단면 안에 있고,
$Q$와 $A$의 빨간 점선은 두께 방향 성분을 갖는다는 점을 여러 각도에서 확인할 수 있다.

![von Mises 항복 원통을 한 바퀴 돌려 보며 평면응력 단면의 P, Q, R, A와 응력 및 소성변형률 증분의 방향을 비교하는 애니메이션](/assets/img/lecture_notes/metal_plasticity/flow_rule_loading_conditions_rotation.gif){: style="width: 800px; max-width: 100%; height: auto;"}

## 4.3. von Mises 연관 유동법칙

von Mises 항복함수

$$
f=\sigma^{VM}-\sigma^Y,
\qquad
\sigma^{VM}=\sqrt{\frac32\boldsymbol s:\boldsymbol s}
$$

를 응력으로 미분하면

$$
\boxed{
\frac{\partial f}{\partial\boldsymbol\sigma}
=\frac32\frac{\boldsymbol s}{\sigma^{VM}}}
$$

을 얻는다.[^mises-gradient] 따라서

$$
\boxed{
d\boldsymbol\varepsilon^{pl}
=d\lambda\frac32\frac{\boldsymbol s}{\sigma^{VM}}}
$$

이다. $\operatorname{tr}(\boldsymbol s)=0$이므로
$\operatorname{tr}(d\boldsymbol\varepsilon^{pl})=0$이며, von Mises 연관 유동은
소성변형 중 부피를 바꾸지 않는다.

von Mises 등가소성변형률 증분을

$$
d\bar\varepsilon^{pl}
=\sqrt{\frac23d\boldsymbol\varepsilon^{pl}:d\boldsymbol\varepsilon^{pl}}
$$

로 정의하면 위 유동법칙에서 $d\bar\varepsilon^{pl}=d\lambda$가 된다.
따라서 소성승수는 단순한 임의 계수가 아니라 누적 등가소성변형률의 증분으로
해석할 수 있다.

## 4.4. 대표 응력상태의 유동방향

4.1절 그림의 네 응력 상태에 $d\boldsymbol\varepsilon^{pl}=(3/2)d\lambda\,\boldsymbol s/\sigma^{VM}$을
적용한다. 각 예제에서 응력은 항복면 위에 있고 소성변형이 진행된다고 가정한다.

### 일축 인장과 등2축 인장

일축 인장 $A$에서 $\boldsymbol s$의 주성분은 $(\sigma/3)(2,-1,-1)$이고,
등2축 인장 $C$의 주응력 $(\sigma,\sigma,0)$에 대응하는 편차응력의 주성분은
$(\sigma/3)(1,1,-2)$이다. 두 상태 모두 $\sigma>0$이면 $\sigma^{VM}=\sigma$이므로

$$
\begin{aligned}
A:\quad (d\varepsilon_1^{pl},d\varepsilon_2^{pl},d\varepsilon_3^{pl})
&=d\lambda(1,-\tfrac12,-\tfrac12),\\
C:\quad (d\varepsilon_1^{pl},d\varepsilon_2^{pl},d\varepsilon_3^{pl})
&=d\lambda(\tfrac12,\tfrac12,-1).
\end{aligned}
$$

예를 들어 $d\lambda=0.002$이면 일축 인장에서는 $(0.002,-0.001,-0.001)$,
등2축 인장에서는 $(0.001,0.001,-0.002)$이다.
두 상태 모두 면외 응력이 0이지만 면외 소성변형률은 음수다.

### 순수전단

$\sigma_{12}=\sigma_{21}=\tau\ne0$이고 다른 응력 성분이 0이면
$\boldsymbol s=\boldsymbol\sigma$이고 $\sigma^{VM}=\sqrt3\lvert\tau\rvert$이다.
따라서 텐서 전단변형률과 공학전단변형률의 소성 증분은 각각

$$
d\varepsilon_{12}^{pl}=d\varepsilon_{21}^{pl}
=\frac{\sqrt3}{2}d\lambda\,\operatorname{sgn}(\tau),
\qquad
d\gamma_{12}^{pl}=\sqrt3\,d\lambda\,\operatorname{sgn}(\tau)
$$

이다. 수직 성분은 모두 0이다. 주응력 좌표에서는 인장 주방향으로 늘고
압축 주방향으로 같은 양만큼 줄어든다. 이것이 그림의 순수전단점 $D$에서 보이는 방향이다.

### 평면변형 인장

평면응력 $\sigma_3=0$에서 방향 2의 소성변형이 구속된 $B$를 생각하자.
$d\varepsilon_2^{pl}=0$이려면 $s_2=\sigma_2-(\sigma_1+\sigma_2)/3=0$이어야 하므로
$\sigma_2=\sigma_1/2$이다. 이때 편차응력의 주성분은 $(\sigma_1/2,0,-\sigma_1/2)$이고,
$\sigma_1>0$이면 $\sigma^{VM}=(\sqrt3/2)\sigma_1$이다. 따라서 항복점은

$$
(\sigma_1,\sigma_2,\sigma_3)
=\sigma^Y(2/\sqrt3,1/\sqrt3,0)
$$

이다. 방향 2의 소성변형률이 0이어도 그 방향의 응력은 양수다.
소성 체적변형이 없으므로 방향 1의 소성 신장만큼 방향 3에서 수축한다.

**Tresca와의 비교.** 최대·최소 주응력이 각각 유일한 매끄러운 면에서는
Tresca 연관 유동의 법선이 두 주응력 방향의 성분으로 정해진다.
모서리에서는 양쪽 면의 바깥 법선을 비음수 계수로 조합한 방향이 가능하다.

## 4.5. 일관성 조건으로 소성승수 구하기 (심화)

항복면의 법선을 $\boldsymbol n=\partial f/\partial\boldsymbol\sigma$로 두고,
등방경화에 의한 항복응력 증가를 $d\sigma^Y=H\,d\lambda$로 쓰자.
소성적재 중 일관성 조건은

$$
df=\boldsymbol n:d\boldsymbol\sigma-d\sigma^Y=0
$$

이다. Hooke 법칙의 증분형

$$
d\boldsymbol\sigma
=\boldsymbol E:(d\boldsymbol\varepsilon-d\lambda\boldsymbol n)
$$

을 대입하면

$$
\boxed{
d\lambda
=\frac{\boldsymbol n:\boldsymbol E:d\boldsymbol\varepsilon}
{\boldsymbol n:\boldsymbol E:\boldsymbol n+H}}
$$

을 얻는다. 즉 소성승수는 부과한 전체 변형률 증분, 탄성계수, 현재 항복면의
법선방향과 경화계수로 정해진다. 등방탄성체의 von Mises 조건에서는
$\boldsymbol E:\boldsymbol n=2G\boldsymbol n$,
$\boldsymbol n:\boldsymbol n=3/2$이므로

$$
d\lambda
=\frac{2G\,\boldsymbol n:d\boldsymbol\varepsilon}{3G+H}
$$

이다. $H=0$이면 완전소성, $H>0$이면 소성변형과 함께 항복면이 확장되는
경화거동에 해당한다. 구체적인 경화법칙은 다음 장에서 다룬다.

# 5. 전위 슬립과 Schmid 법칙

- 금속에서 소성 변형은 전위의 슬립 메커니즘으로 수용된다.

- 한 슬립계는 슬립면 법선 $\boldsymbol n$과 슬립방향 $\boldsymbol b$로 이루어진다.

![인장축에 대해 슬립면 법선 n과 슬립방향 b가 각각 각도 phi와 lambda를 이루는 단면도](/assets/img/lecture_notes/metal_plasticity/schmid_resolved_shear.png){: style="width: 1000px; max-width: 100%; height: auto;"}

일축 인장응력 $\sigma$가 작용하면 분해전단응력은
$\tau^s=\sigma\cos\phi\cos\lambda$이다. 따라서 인장축과 슬립면 법선 및
슬립방향 사이의 기하학이 어떤 슬립계가 먼저 활성화되는지를 결정한다.

- Schmid 법칙

  - 외부 응력 $\boldsymbol \sigma$가 가해졌을 때, 슬립계 s에 전달되는 분해 전단 응력은 아래와 같이 구한다.

$$
\tau^s=({\boldsymbol\sigma}\cdot {\boldsymbol n}^s)\cdot \boldsymbol b^s=\sum_{i=1}^3\sum_{j=1}^3\sigma_{ij}n_i^sb_j^s
$$

  - 이를 Schmid tensor $\boldsymbol m$을 활용해 표현할 수 있다.

$$
\boldsymbol m^s = \frac{1}{2}(\boldsymbol{n}^s\otimes\boldsymbol{b}^s+
\boldsymbol{b}^s\otimes\boldsymbol{n}^s)
$$

$$
m^s_{ij}=\frac{1}{2}(n_i^sb_j^s+n_j^sb_i^s), \text{ with } i=1,2,3 \ \ \ j=1,2,3
$$

- 응력텐서의 특징 $\sigma_{ij}=\sigma_{ji}$로 인해 아래를 만족한다.

$$
\tau^s=({\boldsymbol\sigma}\cdot {\boldsymbol n}^s)\cdot \boldsymbol b^s=\sum_{i=1}^3\sum_{j=1}^3\sigma_{ij}n_i^sb_j^s=\sum_{i=1}^3\sum_{j=1}^3\sigma_{ij}m_{ij}^s
$$

- double contraction 활용해 더욱 간략히 표기할 수 있다.

$$
\tau^s=\boldsymbol\sigma:\boldsymbol m^s
$$

# 6. 전위 슬립 조건

- 모든 슬립계의 CRSS값, $\tau_c$가 동일하다면, 소성 변형의 시작은 최대 분해 전단 응력값이 $\tau^{crss}$ 값과 같을 때 발생한다.

$$
\max_s|\tau^s|=\tau_c
$$

# 7. 속도 의존형 정식화

- 앞서 논의한 아래와 같은 항복 조건을 좀 더 유연하게 적용한 경우가 있다.

$$
\max_s|\tau^s|=\tau_c
$$

- 각 슬립계에서, 다음과 같은 '멱함수'의 형태로 각 전단 변형률 속도와 연계된다.

- 우선 각 슬립계의 전달 변형률 속도를 각 슬립계에 작용하는 분해전단 응력,
  그리고 각 슬립계의 임계 분해 전단 응력의 함수로 표현한다.

$$
\dot\gamma^s/\dot{\gamma_0}=(\tau^s/\tau_c^s)^n
$$

- 위 식의 문제는 $\pm$ 전단 방향을 제대로 고려하지 못한다는 점이다.
  - $\tau^s<0$ 일 때 항상 $\dot\gamma^s<0$을 만족하지 못한다.
  - 이는 $n$값이 짝수냐 홀수냐에 따라 영향을 받는다.

- 아래 표현이 더욱 적절하다.

$$
\dot\gamma^s/\dot{\gamma_0}=(|\tau^s|/\tau_c^s)^n\text{sgn}(\tau^s)
$$

- 멱함수 안의 전단응력 크기는 항상 양수로 두고, $\text{sgn}(\tau^s)$를 곱하여 $\dot\gamma^s$와 $\tau^s$의 부호를 일치시킨다.

# 8. 결정립 내 변형률

- 한 결정립 내 여러 슬립계가 12개 있다면

$$
\dot{\boldsymbol\varepsilon}^{pl}=\sum_s^{12} \dot\gamma^s \boldsymbol{m}^s
$$

- 따라서, 앞선 전단 변형 속도 식을 대입하면

$$
\dot{\boldsymbol\varepsilon}^{pl}=\sum_s^{12} \dot\gamma_0\bigg(\frac{|\tau^s|}{\tau_c^s}\bigg)^n\text{sgn}(\tau^s) \boldsymbol{m}^s
$$

- Schmid law를 대입하면

$$
\dot{\boldsymbol\varepsilon}^{pl}=\sum_s^{12} \dot\gamma_0\bigg(\frac{|\boldsymbol m^s:\boldsymbol\sigma|}{\tau_c^s}\bigg)^n\text{sgn}(\boldsymbol m^s:\boldsymbol\sigma) \boldsymbol{m}^s
$$


- 위 식을 첨자표기법으로 나타내면 각 성분의 합을 명확히 확인할 수 있다.


$$
\dot{\varepsilon}^{pl}_{ij}
=\sum_{s=1}^{12}\dot\gamma_0
\left(\frac{|\tau^s|}{\tau_c^s}\right)^n
\operatorname{sgn}(\tau^s)m^s_{ij},
\qquad
\tau^s=\sum_{k=1}^{3}\sum_{l=1}^{3}m^s_{kl}\sigma_{kl}
$$

# 9. 연속체 유동법칙과 결정 유동법칙의 연결

앞의 연속체 유동법칙은 하나의 항복면과 그 법선으로 거시적 소성변형률을 기술한다.
결정 유동법칙은 각 슬립계의 분해전단응력과 전단변형률속도를 먼저 구한 뒤
$\dot{\boldsymbol\varepsilon}^{pl}=\sum_s\dot\gamma^s\boldsymbol m^s$로 합한다.
두 표현의 해상도는 다르지만 모두 응력상태로부터 소성변형률의 방향과 크기를
정한다는 공통점을 갖는다.

속도 비의존 연속체 소성모델에서는

$$
f\leq0,\qquad d\lambda\geq0,\qquad f\,d\lambda=0
$$

인 상보조건을 만족한다. $f<0$이면 $d\lambda=0$이고 탄성적으로 거동한다. $f=0$에서
소성 적재가 일어나면 갱신된 응력이 항복면 위에 머물도록 $df=0$인 일관성 조건을
적용한다. von Mises 연관 유동법칙에서는
$\operatorname{tr}(d\boldsymbol\varepsilon^{pl})=0$이므로 소성 체적변형이 없다.

# 10. 소성일과 등가소성변형률

## 10.1. 응력 일률과 소성일

힘 $F$가 그 방향으로 물체를 $dx$만큼 움직이면 $d\mathcal W=F\,dx$이다.
길이 $L$, 단면적 $A$인 균일한 봉에서 $F=\sigma A$,
$d\varepsilon=dx/L$이므로 단위 부피당 일은 $dw=\sigma\,d\varepsilon$이다.

![일축 봉의 끝단에 힘 F가 작용하여 끝단 위치가 x에서 x+dx로 변하는 모습](/assets/img/lecture_notes/metal_plasticity/plastic_work_force_displacement.png){: style="width: 900px; max-width: 100%; height: auto;"}

3차원 작은 변형에서는

$$
dw=\boldsymbol\sigma:d\boldsymbol\varepsilon,
\qquad
dw^{pl}=\boldsymbol\sigma:d\boldsymbol\varepsilon^{pl}
$$

이다. 소성일은 경로를 따라

$$
w^{pl}(t)=\int_0^t
\boldsymbol\sigma:\dot{\boldsymbol\varepsilon}^{pl}\,dt
$$

로 누적되므로 최종 응력과 최종 소성변형률만으로는 일반적으로 정할 수 없다.
소성일의 대부분은 열로 소산되고 일부는 전위 등 미세조직 변화에 저장될 수 있으므로,
별도 가정 없이 소성일 전체를 발생 열과 같다고 두어서는 안 된다.

## 10.2. 등가소성변형률의 누적

누적 von Mises 등가소성변형률은

$$
\boxed{
\bar\varepsilon^{pl}(t)
=\int_0^t\sqrt{\frac23
\dot{\boldsymbol\varepsilon}^{pl}:
\dot{\boldsymbol\varepsilon}^{pl}}\,dt}
$$

이다. 각 증분의 크기를 더하므로 소성변형이 진행되는 동안 감소하지 않는다.
하중반전으로 최종 소성변형률 텐서의 일부 성분이 상쇄되어도 이미 누적된
$\bar\varepsilon^{pl}$은 사라지지 않는다.

일축 소성변형에서는 소성 비압축성에 의해

$$
d\varepsilon_1^{pl}=d\varepsilon^{pl},\qquad
d\varepsilon_2^{pl}=d\varepsilon_3^{pl}=-\frac12d\varepsilon^{pl}
$$

이므로 $d\bar\varepsilon^{pl}=|d\varepsilon^{pl}|$이다. 단순전단에서는
$d\bar\varepsilon^{pl}=|d\gamma^{pl}|/\sqrt3$이다.

## 10.3. 소성일의 등가 표현

von Mises 연관 유동법칙을 사용하면

$$
\boxed{dw^{pl}=\sigma^{VM}d\bar\varepsilon^{pl}}
$$

을 얻는다. 정수압 성분은
$\boldsymbol I:d\boldsymbol\varepsilon^{pl}=\operatorname{tr}(d\boldsymbol\varepsilon^{pl})=0$
이므로 소성일에 직접 기여하지 않는다. 변형경화가 있으면 누적 소성일은

$$
w^{pl}=\int_0^{\bar\varepsilon^{pl}}
\sigma^{VM}\,d\bar\varepsilon^{pl}
$$

이며 유동응력–등가소성변형률 곡선 아래의 면적이다.

예를 들어 유동응력 $300\,\mathrm{MPa}$가 일정한 일축 인장에서
$\bar\varepsilon^{pl}=0.10$까지 변형되면
$w^{pl}=30\,\mathrm{MPa}=30\,\mathrm{MJ/m^3}$이다.

# 11. 연습 문제

## 문제 1

소성변형률 증분을 탄성변형률 증분과 전체 변형률 증분으로 나타내라.

<!--
풀이와 해답:
d epsilon^p=d epsilon-d epsilon^e이다.
-->

## 문제 2

연관 유동법칙에서 소성변형률 증분의 방향은 무엇으로 결정되는가?

<!--
풀이와 해답:
항복함수의 응력에 대한 gradient, 즉 항복면의 법선방향으로 결정된다.
-->

## 문제 3

Schmid 법칙에서 분해전단응력이 임계분해전단응력에 도달하면 무엇이 시작되는가?

<!--
풀이와 해답:
해당 슬립계에서 전위 슬립이 시작된다.
-->

## 문제 4

소성승수는 소성변형이 발생하지 않을 때 어떤 값을 갖는가?

<!--
풀이와 해답:
0이다.
-->

## 문제 5

von Mises 연관 유동법칙에서 소성변형률 증분의 trace가 0인 이유를 설명하라.

<!--
풀이와 해답:
소성변형률 증분은 편차응력 s에 비례하고 tr(s)=0이므로
tr(d epsilon^pl)=0이다. 따라서 소성 체적변형이 없다.
-->

## 문제 6

일축 유동응력 $250\,\mathrm{MPa}$가 일정한 상태에서 등가소성변형률이
$0.08$ 증가하였다. 단위 부피당 소성일을 구하라.

<!--
풀이와 해답:
w^pl=sigma^VM Delta epsilon_bar^pl=250 MPa x 0.08=20 MPa=20 MJ/m^3이다.
-->

## 문제 7

공학소성전단변형률이 단조롭게 $0$에서 $0.12$까지 증가하였다.
누적 von Mises 등가소성변형률을 구하라.

<!--
풀이와 해답:
epsilon_bar^pl=gamma^pl/sqrt(3)=0.12/sqrt(3) about 0.0693이다.
-->

[^mises-gradient]: $\boldsymbol s=\boldsymbol\sigma-\tfrac13\operatorname{tr}(\boldsymbol\sigma)\boldsymbol I$와
    $\operatorname{tr}(\boldsymbol s)=0$을 사용하면
    $\partial(\boldsymbol s:\boldsymbol s)/\partial\boldsymbol\sigma=2\boldsymbol s$이다.
    이를 $\sigma^{VM}=\sqrt{(3/2)\boldsymbol s:\boldsymbol s}$에 연쇄법칙으로 적용하면
    $\partial\sigma^{VM}/\partial\boldsymbol\sigma=(3/2)\boldsymbol s/\sigma^{VM}$을 얻는다.

---

[이전 강의](/assets/lecture_notes/5_1_polycrystalline_plasticity/metal_plasticity_12_plastic_yield.md) · [강의 목록](/_lectures/5_1_polycrystalline_Plasticity.md) · [다음 강의](/assets/lecture_notes/5_1_polycrystalline_plasticity/metal_plasticity_14_hardening.md)
