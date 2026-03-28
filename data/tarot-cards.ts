import { TarotCard } from "@/types/tarot";

export const MAJOR_ARCANA: TarotCard[] = [
  {
    id: "major-00-fool",
    number: 0,
    name: "The Fool",
    arcanaType: "major",
    symbol: "✶",
    imageUrl: "https://upload.wikimedia.org/wikipedia/commons/9/90/RWS_Tarot_00_Fool.jpg",
    uprightMeaning: {
      keywords: ["시작", "자유", "모험", "신뢰"],
      interpretation:
        "새로운 길이 열리는 카드입니다. 계산보다 순수한 직감과 용기를 믿고 첫걸음을 내딛을 때 흐름이 살아납니다.",
    },
    reversedMeaning: {
      keywords: ["무모함", "충동", "미숙함", "주의 부족"],
      interpretation:
        "준비되지 않은 도약은 손실로 이어질 수 있습니다. 지금은 속도보다 안전장치와 현실 점검이 먼저입니다.",
    },
  },
  {
    id: "major-01-magician",
    number: 1,
    name: "The Magician",
    arcanaType: "major",
    symbol: "✦",
    imageUrl: "https://upload.wikimedia.org/wikipedia/commons/d/de/RWS_Tarot_01_Magician.jpg",
    uprightMeaning: {
      keywords: ["의지", "실현", "집중", "자원 활용"],
      interpretation:
        "당신에게 필요한 도구는 이미 갖춰져 있습니다. 산만함을 줄이고 의도를 한곳에 모으면 현실화가 빠르게 진행됩니다.",
    },
    reversedMeaning: {
      keywords: ["조작", "방향 상실", "능력 남용", "지연"],
      interpretation:
        "재능은 충분하지만 방향이 흐려졌습니다. 타인 통제보다 자신의 진짜 목적을 다시 정렬해야 성과가 납니다.",
    },
  },
  {
    id: "major-02-high-priestess",
    number: 2,
    name: "The High Priestess",
    arcanaType: "major",
    symbol: "☾",
    imageUrl: "https://upload.wikimedia.org/wikipedia/commons/8/88/RWS_Tarot_02_High_Priestess.jpg",
    uprightMeaning: {
      keywords: ["직관", "잠재의식", "침묵", "내면 지혜"],
      interpretation:
        "지금은 외부 정보보다 내면의 감각이 정확합니다. 서두르지 말고 충분히 관찰하면 중요한 진실이 드러납니다.",
    },
    reversedMeaning: {
      keywords: ["직관 차단", "혼란", "불안", "감정 과잉"],
      interpretation:
        "감정의 파도가 커져 신호를 읽기 어려운 상태입니다. 소음을 줄이고 조용한 시간 속에서 본심을 확인하세요.",
    },
  },
  {
    id: "major-03-empress",
    number: 3,
    name: "The Empress",
    arcanaType: "major",
    symbol: "❀",
    imageUrl: "https://upload.wikimedia.org/wikipedia/commons/d/d2/RWS_Tarot_03_Empress.jpg",
    uprightMeaning: {
      keywords: ["풍요", "창조성", "돌봄", "성장"],
      interpretation:
        "관계와 일 모두에서 키워온 것이 결실로 돌아오는 흐름입니다. 나를 돌보는 태도가 더 큰 풍요를 부릅니다.",
    },
    reversedMeaning: {
      keywords: ["과잉 보호", "의존", "정체", "소진"],
      interpretation:
        "돌봄이 통제로 바뀌거나 에너지가 고갈되기 쉽습니다. 균형을 회복하고 나의 욕구도 동등하게 챙기세요.",
    },
  },
  {
    id: "major-04-emperor",
    number: 4,
    name: "The Emperor",
    arcanaType: "major",
    symbol: "♜",
    imageUrl: "https://upload.wikimedia.org/wikipedia/commons/c/c3/RWS_Tarot_04_Emperor.jpg",
    uprightMeaning: {
      keywords: ["구조", "권위", "안정", "책임"],
      interpretation:
        "명확한 기준과 체계를 세우면 상황이 정돈됩니다. 감정에 끌리기보다 원칙을 지키는 태도가 필요합니다.",
    },
    reversedMeaning: {
      keywords: ["독단", "경직", "통제 과잉", "갈등"],
      interpretation:
        "지나친 통제가 반발을 부를 수 있습니다. 리더십은 강압보다 유연한 조율에서 더 강해집니다.",
    },
  },
  {
    id: "major-05-hierophant",
    number: 5,
    name: "The Hierophant",
    arcanaType: "major",
    symbol: "☉",
    imageUrl: "https://upload.wikimedia.org/wikipedia/commons/8/8d/RWS_Tarot_05_Hierophant.jpg",
    uprightMeaning: {
      keywords: ["전통", "가르침", "제도", "가치"],
      interpretation:
        "검증된 방식과 조언이 도움이 되는 시기입니다. 경험자와의 연결 속에서 정답에 가까워질 수 있습니다.",
    },
    reversedMeaning: {
      keywords: ["교조성", "반항", "가치 충돌", "틀 깨기"],
      interpretation:
        "남의 규칙이 지금의 나와 맞지 않을 수 있습니다. 관습을 무조건 따르기보다 나의 기준을 재정립하세요.",
    },
  },
  {
    id: "major-06-lovers",
    number: 6,
    name: "The Lovers",
    arcanaType: "major",
    symbol: "♡",
    imageUrl: "https://upload.wikimedia.org/wikipedia/commons/d/db/RWS_Tarot_06_Lovers.jpg",
    uprightMeaning: {
      keywords: ["사랑", "선택", "조화", "가치 일치"],
      interpretation:
        "중요한 선택에서 관계와 가치의 정렬이 핵심입니다. 끌림보다 깊은 진심에 맞춘 결정이 오래갑니다.",
    },
    reversedMeaning: {
      keywords: ["불화", "유혹", "우유부단", "불일치"],
      interpretation:
        "마음과 현실이 어긋나 갈등이 커질 수 있습니다. 회피보다 솔직한 대화와 분명한 선택이 필요합니다.",
    },
  },
  {
    id: "major-07-chariot",
    number: 7,
    name: "The Chariot",
    arcanaType: "major",
    symbol: "✧",
    imageUrl: "https://upload.wikimedia.org/wikipedia/commons/9/9b/RWS_Tarot_07_Chariot.jpg",
    uprightMeaning: {
      keywords: ["추진력", "승리", "의지", "통제"],
      interpretation:
        "상반된 힘을 하나로 모아 전진할 수 있는 카드입니다. 목표를 명확히 잡으면 성과가 따라옵니다.",
    },
    reversedMeaning: {
      keywords: ["폭주", "방향 상실", "좌절", "통제 실패"],
      interpretation:
        "속도는 빠르지만 방향이 흐릴 수 있습니다. 지금은 잠시 페이스를 낮추고 경로를 재설정해야 합니다.",
    },
  },
  {
    id: "major-08-strength",
    number: 8,
    name: "Strength",
    arcanaType: "major",
    symbol: "♌",
    imageUrl: "https://upload.wikimedia.org/wikipedia/commons/f/f5/RWS_Tarot_08_Strength.jpg",
    uprightMeaning: {
      keywords: ["용기", "인내", "자제", "연민"],
      interpretation:
        "진짜 힘은 부드러운 통제와 끝까지 버티는 인내에서 나옵니다. 감정을 다루는 태도가 결과를 바꿉니다.",
    },
    reversedMeaning: {
      keywords: ["자신감 부족", "감정 폭발", "소극성", "회피"],
      interpretation:
        "지금은 의지보다 회복이 필요한 때일 수 있습니다. 자신을 다그치기보다 리듬을 회복하는 선택이 우선입니다.",
    },
  },
  {
    id: "major-09-hermit",
    number: 9,
    name: "The Hermit",
    arcanaType: "major",
    symbol: "✵",
    imageUrl: "https://upload.wikimedia.org/wikipedia/commons/4/4d/RWS_Tarot_09_Hermit.jpg",
    uprightMeaning: {
      keywords: ["성찰", "고독", "탐색", "지혜"],
      interpretation:
        "외부 소음을 줄이고 내면의 등불을 따를 때입니다. 혼자만의 시간 속에서 본질적인 답을 찾게 됩니다.",
    },
    reversedMeaning: {
      keywords: ["고립", "외로움", "은둔 과잉", "길 잃음"],
      interpretation:
        "스스로를 너무 오래 닫아두면 시야가 좁아집니다. 적절한 연결과 조언이 다시 방향을 밝혀줍니다.",
    },
  },
  {
    id: "major-10-wheel-of-fortune",
    number: 10,
    name: "Wheel of Fortune",
    arcanaType: "major",
    symbol: "☸",
    imageUrl: "https://upload.wikimedia.org/wikipedia/commons/3/3c/RWS_Tarot_10_Wheel_of_Fortune.jpg",
    uprightMeaning: {
      keywords: ["전환점", "변화", "타이밍", "운의 흐름"],
      interpretation:
        "흐름이 바뀌는 시점입니다. 변화에 저항하기보다 타이밍을 읽고 올라타면 기회가 커집니다.",
    },
    reversedMeaning: {
      keywords: ["악순환", "지연", "저항", "통제 불가"],
      interpretation:
        "뜻대로 되지 않아도 흐름은 계속 움직입니다. 고집을 낮추고 작은 패턴부터 바꾸면 순환이 달라집니다.",
    },
  },
  {
    id: "major-11-justice",
    number: 11,
    name: "Justice",
    arcanaType: "major",
    symbol: "⚖",
    imageUrl: "https://upload.wikimedia.org/wikipedia/commons/e/e0/RWS_Tarot_11_Justice.jpg",
    uprightMeaning: {
      keywords: ["공정", "진실", "균형", "책임"],
      interpretation:
        "감정과 사실을 분리해 판단해야 할 시기입니다. 정직하게 책임을 다할수록 장기적으로 유리해집니다.",
    },
    reversedMeaning: {
      keywords: ["불공정", "편향", "책임 회피", "왜곡"],
      interpretation:
        "한쪽 시선에 치우치면 결론이 흔들립니다. 불리해 보여도 객관적 기준을 회복하는 것이 가장 안전합니다.",
    },
  },
  {
    id: "major-12-hanged-man",
    number: 12,
    name: "The Hanged Man",
    arcanaType: "major",
    symbol: "⟁",
    imageUrl: "https://upload.wikimedia.org/wikipedia/commons/2/2b/RWS_Tarot_12_Hanged_Man.jpg",
    uprightMeaning: {
      keywords: ["멈춤", "관점 전환", "수용", "희생"],
      interpretation:
        "전진이 멈춘 것이 아니라 시야를 바꾸는 시간입니다. 관점이 바뀌면 막혔던 길이 새롭게 열립니다.",
    },
    reversedMeaning: {
      keywords: ["지연", "고집", "정체", "무의미한 버팀"],
      interpretation:
        "버티는 이유가 흐려진 상태입니다. 지금은 놓아야 할 것을 정리하고 다시 움직일 결단이 필요합니다.",
    },
  },
  {
    id: "major-13-death",
    number: 13,
    name: "Death",
    arcanaType: "major",
    symbol: "☥",
    imageUrl: "https://upload.wikimedia.org/wikipedia/commons/d/d7/RWS_Tarot_13_Death.jpg",
    uprightMeaning: {
      keywords: ["종결", "변환", "정리", "재생"],
      interpretation:
        "끝은 파괴가 아니라 다음 주기를 위한 전환입니다. 낡은 패턴을 정리할수록 새로운 가능성이 시작됩니다.",
    },
    reversedMeaning: {
      keywords: ["변화 거부", "집착", "정체", "미련"],
      interpretation:
        "이미 끝난 것을 붙잡으면 소모만 커집니다. 아픈 정리라도 수용할 때 회복 속도가 빨라집니다.",
    },
  },
  {
    id: "major-14-temperance",
    number: 14,
    name: "Temperance",
    arcanaType: "major",
    symbol: "⚗",
    imageUrl: "https://upload.wikimedia.org/wikipedia/commons/f/f8/RWS_Tarot_14_Temperance.jpg",
    uprightMeaning: {
      keywords: ["조화", "절제", "치유", "통합"],
      interpretation:
        "극단보다 균형이 답이 되는 카드입니다. 서로 다른 요소를 부드럽게 섞을수록 안정적인 결과가 나옵니다.",
    },
    reversedMeaning: {
      keywords: ["불균형", "과잉", "조급함", "산만"],
      interpretation:
        "리듬이 깨져 효율이 떨어질 수 있습니다. 속도를 낮추고 생활과 감정의 균형부터 재정비하세요.",
    },
  },
  {
    id: "major-15-devil",
    number: 15,
    name: "The Devil",
    arcanaType: "major",
    symbol: "♄",
    imageUrl: "https://upload.wikimedia.org/wikipedia/commons/5/55/RWS_Tarot_15_Devil.jpg",
    uprightMeaning: {
      keywords: ["집착", "속박", "유혹", "의존"],
      interpretation:
        "즉각적 만족이 장기적 자유를 제한할 수 있습니다. 무엇이 나를 묶고 있는지 자각하는 순간 선택권이 생깁니다.",
    },
    reversedMeaning: {
      keywords: ["해방", "중독 탈피", "각성", "경계 회복"],
      interpretation:
        "오래된 패턴에서 벗어날 기회가 왔습니다. 작은 행동이라도 반복하면 굴레가 분명히 약해집니다.",
    },
  },
  {
    id: "major-16-tower",
    number: 16,
    name: "The Tower",
    arcanaType: "major",
    symbol: "⚡",
    imageUrl: "https://upload.wikimedia.org/wikipedia/commons/5/53/RWS_Tarot_16_Tower.jpg",
    uprightMeaning: {
      keywords: ["붕괴", "충격", "진실 폭로", "재건"],
      interpretation:
        "예상치 못한 변화가 오더라도 거짓 기반을 정리하는 과정입니다. 무너진 자리에서 더 단단한 재건이 시작됩니다.",
    },
    reversedMeaning: {
      keywords: ["변화 회피", "내부 붕괴", "지연된 정리", "불안"],
      interpretation:
        "피할수록 파열음이 커질 수 있습니다. 작은 균열일 때 직면하고 정리하는 편이 훨씬 안전합니다.",
    },
  },
  {
    id: "major-17-star",
    number: 17,
    name: "The Star",
    arcanaType: "major",
    symbol: "✷",
    imageUrl: "https://upload.wikimedia.org/wikipedia/commons/d/db/RWS_Tarot_17_Star.jpg",
    uprightMeaning: {
      keywords: ["희망", "치유", "영감", "회복"],
      interpretation:
        "혼란 뒤에 맑은 기운이 돌아옵니다. 진정성 있게 나아갈수록 신뢰와 회복의 흐름이 커집니다.",
    },
    reversedMeaning: {
      keywords: ["비관", "의욕 저하", "신뢰 부족", "무기력"],
      interpretation:
        "빛이 약해 보일 뿐 완전히 사라진 것은 아닙니다. 작은 성취를 쌓아 자기 신뢰를 다시 회복하세요.",
    },
  },
  {
    id: "major-18-moon",
    number: 18,
    name: "The Moon",
    arcanaType: "major",
    symbol: "☽",
    imageUrl: "https://upload.wikimedia.org/wikipedia/commons/7/7f/RWS_Tarot_18_Moon.jpg",
    uprightMeaning: {
      keywords: ["무의식", "불안", "환상", "모호함"],
      interpretation:
        "확신이 어려운 구간일수록 섣부른 단정은 피해야 합니다. 감정의 파도를 관찰하면 핵심 단서가 보입니다.",
    },
    reversedMeaning: {
      keywords: ["혼란 해소", "진실 노출", "직면", "불안 완화"],
      interpretation:
        "흐릿했던 장면이 점차 선명해지고 있습니다. 확인 가능한 사실부터 잡으면 불안이 빠르게 정리됩니다.",
    },
  },
  {
    id: "major-19-sun",
    number: 19,
    name: "The Sun",
    arcanaType: "major",
    symbol: "☀",
    imageUrl: "https://upload.wikimedia.org/wikipedia/commons/1/17/RWS_Tarot_19_Sun.jpg",
    uprightMeaning: {
      keywords: ["성공", "기쁨", "활력", "명료함"],
      interpretation:
        "긍정적 에너지와 명확성이 강하게 작동합니다. 진심을 숨기지 않을수록 좋은 결과가 빠르게 드러납니다.",
    },
    reversedMeaning: {
      keywords: ["지연", "에너지 저하", "과낙관", "일시적 흐림"],
      interpretation:
        "성공의 가능성은 유효하지만 리듬이 늦을 수 있습니다. 과속을 줄이고 꾸준함을 유지하면 다시 밝아집니다.",
    },
  },
  {
    id: "major-20-judgement",
    number: 20,
    name: "Judgement",
    arcanaType: "major",
    symbol: "♆",
    imageUrl: "https://upload.wikimedia.org/wikipedia/commons/d/dd/RWS_Tarot_20_Judgement.jpg",
    uprightMeaning: {
      keywords: ["각성", "부름", "결단", "재평가"],
      interpretation:
        "과거를 정리하고 다음 단계로 건너갈 타이밍입니다. 미뤄둔 결정을 실행할 때 흐름이 크게 전환됩니다.",
    },
    reversedMeaning: {
      keywords: ["자기 의심", "미루기", "회피", "용서 거부"],
      interpretation:
        "이미 알고 있는 답을 미루고 있을 수 있습니다. 완벽한 확신보다 지금 가능한 결단이 변화를 부릅니다.",
    },
  },
  {
    id: "major-21-world",
    number: 21,
    name: "The World",
    arcanaType: "major",
    symbol: "◌",
    imageUrl: "https://upload.wikimedia.org/wikipedia/commons/f/ff/RWS_Tarot_21_World.jpg",
    uprightMeaning: {
      keywords: ["완성", "성취", "통합", "확장"],
      interpretation:
        "하나의 사이클이 성숙하게 완성됩니다. 성취를 인정하고 마무리할 때 다음 확장이 자연스럽게 시작됩니다.",
    },
    reversedMeaning: {
      keywords: ["미완", "지연", "정체", "남은 과제"],
      interpretation:
        "마지막 정리가 남아 흐름이 막힌 상태입니다. 작아 보여도 끝맺음을 실행하면 다시 순환이 열립니다.",
    },
  },
];

export const READING_CATEGORIES = ["연애", "진로", "인간관계", "오늘의 운세"];

export const SUGGESTED_QUESTIONS = [
  "지금 내 연애운은 어떨까?",
  "현재 고민의 흐름은 어떻게 될까?",
  "오늘 나에게 필요한 메시지는?",
  "지금 시작하려는 일이 괜찮을까?",
];
