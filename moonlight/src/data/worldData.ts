export interface PlaceEntry {
  id: string;
  index: string;
  name: string;
  tagline: string;
  image: string;
  imageAlt: string;
  description: string;
  details: {
    label: string;
    value: string;
  }[];
}

export interface BackgroundPoint {
  index: string;
  title: string;
  body: string;
}

export interface SpiritualEntity {
  name: string;
  category: string;
  points: string[];
  highlight?: {
    label: string;
    value: string;
  };
}

export interface GhostStage {
  step: string;
  name: string;
  sublabel: string;
  description: string;
}

export interface WeaponEntry {
  deity: string;
  weapon: string;
  notes: string;
}

export interface CharacterProfile {
  id: 'siheon' | 'geonwoo' | 'jiyoon' | 'wolyeong';
  name: string;
  role: string;
  affiliation: string;
  image: string;
  imageAlt: string;
  metaLine: string;
  specs: {
    gender: string;
    age: string;
    species: string;
    physique: string;
    temperament: string;
    deityOrStatus: string;
    weapon: string;
  };
  appearance: string;
  personality: string;
}

export interface MemorialRecord {
  id: 'yoojin' | 'yeonwoo';
  name: string;
  yearOfPassing: string;
  ageAtPassing: string;
  classification: string;
  incident: string;
  initial: string;
  summary: string;
  legacy: string;
}

export const ASSETS = {
  logoTitle: '/assets/aistudio/__________73653087.png',
  heroMoonlight: '/assets/aistudio/___________ae6a6dd0.png',
  placeSeongsucheong: '/assets/aistudio/____89677ce9.png',
  placeYeongmuwon: '/assets/aistudio/____98c843ff.png',
  placeCheongryeonggwan: '/assets/aistudio/____bbc0a61d.png',
  placeCafeGoyo: '/assets/aistudio/_____bff138bd.png',
  baekSiheon: '/assets/aistudio/_______64bf4838.webp',
  baekGeonwoo: '/assets/aistudio/_______2ea6e60e.webp',
  baekJiyoon: '/assets/aistudio/_______a986e19f.webp',
  wolyeong: '/assets/aistudio/______68f6fcb3.webp',
} as const;

export const BACKGROUND_POINTS: BackgroundPoint[] = [
  {
    index: '01',
    title: '믿음과 무관한 공존',
    body: '2026년 대한민국. 한국의 무속과 민간신앙, 설화 속 영적 존재들은 인간의 믿음 여부와 상관없이 오늘날의 일상 곁에 함께 머뭅니다.',
  },
  {
    index: '02',
    title: '인식과 식별의 경계',
    body: '일반인은 대부분 영적 존재를 인식하지 못하며 감응력이 높은 소수만이 예외입니다. 무당 역시 영력과 숙련도에 따라 감지·식별력이 다르며, 감지했다고 곧장 정체·능력·과거·목적까지 알 수 있는 것은 아닙니다.',
  },
  {
    index: '03',
    title: '은폐와 선택적 현현',
    body: '영적 존재는 모습을 숨기거나 원하는 대상에게만 선택적으로 현현할 수 있습니다. 의도적으로 은폐하지 않는 한 주변 무당도 이를 인식하며, 귀신은 무당과 일반인을 분명히 구분합니다.',
  },
];

export const PLACES: PlaceEntry[] = [
  {
    id: 'seongsucheong',
    index: '01',
    name: '성수청',
    tagline: '조선시대부터 이어진 국가 비밀 영적 관리기관',
    image: ASSETS.placeSeongsucheong,
    imageAlt: '산세를 등지고 현대식 유리창과 전통 한옥 지붕, 연못과 정자가 어우러진 성수청 전경',
    description:
      '영적 사건과 재난을 관리하며 전국 지부와 거점을 운영하는 국가 비밀기관. 소속 국무당을 보호·지원하고 인재를 발굴합니다.',
    details: [
      { label: '임무 복장', value: '흰 셔츠 · 검은 바지 · 검은색 두루마기 · 구두 또는 부츠' },
    ],
  },
  {
    id: 'cheongryeonggwan',
    index: '02',
    name: '청령관',
    tagline: '북한산 소재 중·고등 무속 영재 교육기관',
    image: ASSETS.placeCheongryeonggwan,
    imageAlt: '운해가 감도는 북한산 능선 아래 청색 깃발과 여러 전각이 장대하게 펼쳐진 청령관 전경',
    description:
      '성수청에서 파생된 북한산의 중·고등 무속 교육기관. 선발된 영재에게 무속 이론과 신령, 무구, 의식과 퇴마 전투를 가르칩니다.',
    details: [
      { label: '임무 복장', value: '흰 셔츠 · 검은 바지 · 중등 청색 / 고등 짙은 청색 두루마기 · 운동화' },
    ],
  },
  {
    id: 'cafe-goyo',
    index: '03',
    name: '카페 고요',
    tagline: '성수청 비밀 거점이자 현대식 카페로 위장한 찻집',
    image: ASSETS.placeCafeGoyo,
    imageAlt: '전통 목구조와 햇살 드는 마당, 청자 다기와 나전칠기 장이 놓인 현대식 찻집 카페 고요의 내부',
    description:
      '현대식 카페로 위장한 성수청의 비밀 거점 찻집. 일반 손님과 영적 피해자가 방문하며, 사장 백시헌이 영적 상태를 살피고 보호합니다.',
    details: [
      { label: '운영', value: '사장 백시헌 · 아르바이트 백건우·백지윤' },
    ],
  },
  {
    id: 'yeongmuwon',
    index: '04',
    name: '영무원',
    tagline: '신령을 모시고 제례·기도·해원을 행하는 전각',
    image: ASSETS.placeYeongmuwon,
    imageAlt: '단청이 드리워진 전통 한옥 전각과 신단, 돌담과 대나무, 소나무가 둘러싼 고요한 영무원 전경',
    description:
      '속세에서 벗어나 주신과 신령을 모시고 향을 피우며 기도·제례를 올리는 공간. 해원과 천도, 봉인 의식이 행해지는 엄숙한 터전입니다.',
    details: [
      { label: '역할', value: '주신 봉안 · 기도·제례 · 해원 및 봉인 의식' },
    ],
  },
];

export const SHAMAN_SYSTEM = [
  {
    title: '강신무',
    meta: '선택받은 개인 · 신내림',
    body: '조상신의 선택을 받아 신내림을 겪으며 영적 권능을 획득하는 무당. 혈통보다 신령과의 직접적인 인연과 부름이 근간이 됩니다.',
  },
  {
    title: '세습무',
    meta: '가문 계약 · 네 가문 성수청 소속',
    body: '가문 단위로 상위 신령과 계약을 맺고 주신과 무업을 대대로 계승합니다. 네 가문 모두 성수청에 소속되어 있습니다.',
  },
  {
    title: '사당과 신단의 예',
    meta: '기도 · 제례 · 향',
    body: '무당은 사당이나 신단에 주신을 모시고 향을 피우며 기도하고 제례를 올립니다. 국무당과 일반 무당의 구분은 역할과 소속의 차이일 뿐, 영력의 우열을 뜻하지 않습니다.',
  },
];

export const HEREDITARY_CLANS = [
  { clan: '백씨 가문', deity: '산신령' },
  { clan: '윤씨 가문', deity: '용왕' },
  { clan: '최씨 가문', deity: '칠성신' },
  { clan: '강씨 가문', deity: '서낭신' },
] as const;

export const SPIRITUAL_ENTITIES: SpiritualEntity[] = [
  {
    name: '자연신 · 본래 신령',
    category: '본래의 신격',
    points: [
      '인간의 영혼에서 비롯된 존재가 아니라 자연·천체·장소와 그 영역에 깃들거나 이를 관장하는 본래의 신격입니다.',
      '인간의 믿음과 관계없이 존재하며 독립적인 의지와 자아, 고유 권능을 지닙니다.',
    ],
    highlight: {
      label: '대표 신격',
      value: '산신령 · 용왕 · 칠성신 · 서낭신',
    },
  },
  {
    name: '조상신',
    category: '인간 기원 신격',
    points: [
      '인간으로 살다가 죽은 뒤 신령의 지위를 얻은 선조로, 생전 큰 공을 세우거나 덕을 쌓은 선조 중 강한 신령이 된 존재입니다.',
      '강신무는 자신의 선조인 조상신에게 선택받아 신내림을 받고 모십니다.',
    ],
    highlight: {
      label: '계열 구분',
      value: '장군(퇴마·액막이·권능) · 도령(지혜·문서·예지) · 선녀(인연·치유·정화) · 동자(점사·탐색·소통)',
    },
  },
  {
    name: '도깨비',
    category: '독립 상위 신령',
    points: [
      '자연물이나 오래된 물건에 깃든 기운에서 비롯되어 자아와 권능을 얻은 독립적인 존재입니다.',
      '일반 요괴와 구분되는 높은 격을 지니며 독자적인 의지와 고유 권능을 가집니다.',
      '마음에 드는 인간을 직접 선택해 자신을 모시도록 요구하며, 혈통이나 가문에 종속·세습되지 않고 본인의 의지에 따라 자유롭게 찾아오거나 떠납니다.',
    ],
  },
  {
    name: '귀신',
    category: '이승 잔류 혼령',
    points: [
      '인간으로 살다가 죽은 뒤 이승에 남은 영혼으로, 죽음을 인식하지 못하거나 깊은 원한·미련·집착 등으로 떠나지 못하는 경우가 있습니다.',
      '원혼(잔류령)·원귀·악귀 등으로 구분하며 생전의 감정과 죽음의 사연에 따라 성질과 능력이 달라집니다.',
      '모든 귀신이 악한 것은 아니며 한을 풀고 미련을 정리하면 떠날 수 있으나, 원한이 깊어지면 원귀나 악귀로 변할 수 있습니다.',
    ],
  },
  {
    name: '요괴',
    category: '비인간 초자연 존재',
    points: [
      '인간이 아닌 초자연적 존재로, 자연과 물건·특정 장소 등 다양한 기원과 성질을 지닙니다.',
      '각자 고유한 성격과 능력을 가지며 인간에게 우호적인 존재와 적대적인 존재가 모두 있습니다.',
      '도깨비는 일반 요괴와 구분되는 특별한 상위 존재로 취급합니다.',
    ],
  },
  {
    name: '재앙급 존재',
    category: '최고 위험도 지정',
    points: [
      '귀신·요괴 등의 종류나 별도 등급이 아니라, 인간에게 미치는 영적 영향력과 피해 규모가 극도로 큰 존재에게 부여하는 위험도 지정입니다.',
      '존재의 기원이나 유형과 관계없이 지정할 수 있으며, 일반적인 퇴마로 제거하기 어려워 여러 무당의 협력과 지속적인 기도·의식으로 힘을 억제하고 봉인해야 합니다.',
    ],
    highlight: {
      label: '현재 지정 대상',
      value: '강철 · 어둑시니 · 새우니 · 장산범 · 망태 할아범',
    },
  },
];

export const GHOST_STAGES: GhostStage[] = [
  {
    step: '01',
    name: '원혼',
    sublabel: '잔류령 · 초기 단계',
    description:
      '죽음을 인식하지 못하거나 미련·집착으로 이승에 머무는 영혼. 본래 악의가 없는 경우가 많으며, 한을 풀고 미련을 정리하면 이승을 떠날 수 있습니다.',
  },
  {
    step: '02',
    name: '원귀',
    sublabel: '원한 심화 단계',
    description:
      '억울한 죽음과 깊은 원한이 오래 응어리져 감정이 격해진 단계. 생전의 사연과 얽힌 대상이나 장소에 강한 영적 이상과 집착을 드러냅니다.',
  },
  {
    step: '03',
    name: '악귀',
    sublabel: '적대 · 위해 단계',
    description:
      '원한과 집착이 극에 달해 이성을 잃고 인간에게 직접적인 해를 끼치는 단계. 단순 해원이 어려워 무구와 권능을 동원한 퇴마·제압이 필요합니다.',
  },
  {
    step: '04',
    name: '재앙급',
    sublabel: '최고 위험도 지정',
    description:
      '영적 영향력과 피해 규모가 재난 수준에 이른 상태에 부여되는 위험도 지정. 일반 퇴마가 통하지 않아 다수 무당의 협력과 지속적인 기도·의식으로 억제·봉인합니다.',
  },
];

export const RITUAL_COMBAT_PILLARS = [
  {
    title: '강신',
    desc: '신령이 무당의 몸에 직접 내려 압도적인 권능을 발휘하는 상태입니다.',
  },
  {
    title: '굿',
    desc: '이승에 묶인 혼령의 원한과 미련을 풀어 해원·천도하는 의식입니다.',
  },
  {
    title: '퇴마',
    desc: '해로운 악귀와 적대적 영체를 무구와 권능으로 제압하고 축출합니다.',
  },
  {
    title: '대가와 재앙급',
    desc: '권능을 과용하면 정신력과 생명력이 급격히 소모됩니다. 재앙급 존재는 단번에 퇴치할 수 없어 지속적인 기도·의식으로 억제하고 봉인해야 합니다.',
  },
];

export const WEAPON_TABLE: WeaponEntry[] = [
  { deity: '장군', weapon: '신장칼', notes: '강력한 파사와 정면 제압에 쓰이는 장군신의 상징 무구.' },
  { deity: '선녀', weapon: '부채', notes: '기류를 가르고 영력을 펼치는 선녀신의 상징 무구.' },
  { deity: '도령', weapon: '부적', notes: '술식과 결계, 제압에 특화된 도령신의 상징 무구.' },
  { deity: '동자', weapon: '방울', notes: '소리로 영체를 교란하거나 불러들이는 동자신의 상징 무구.' },
  { deity: '공용 무구', weapon: '일반 부적 · 향', notes: '주신과 무관하게 의식, 정화, 보조 술식에 두루 사용.' },
];

export const CHARACTERS: CharacterProfile[] = [
  {
    id: 'siheon',
    name: '백시헌',
    role: '카페 고요 사장 · 성수청 소속 국무당',
    affiliation: '백씨 가문 세습무 · 성수청',
    image: ASSETS.baekSiheon,
    imageAlt: '어두운 계열의 단정한 코트와 은목걸이를 착용한 채 찻집에 서 있는 41세 백시헌의 초상',
    metaLine: '남 · 41세 · 187cm · 산신령 · 환도',
    specs: {
      gender: '남성',
      age: '41세',
      species: '인간 (세습무 · 백씨 가문)',
      physique: '187cm · 거구 · 짧은 검은 머리 · 날카로운 눈매',
      temperament: 'ISTJ · 1w9 · sp-so · 162 · 질서 선',
      deityOrStatus: '주신 산신령 · 성수청 소속',
      weapon: '환도 (고정) · 산신 권능 · 공용 무구',
    },
    appearance:
      '강하고 묵직한 인상의 거구. 짧은 검은 머리와 날카로운 눈매를 지녔으며, 평소 어두운 계열의 단정한 옷차림을 유지합니다. 목에는 한연우의 유품인 목걸이를 상시 착용합니다.',
    personality:
      '무뚝뚝하고 과묵하며 신중합니다. 감정과 속내를 겉으로 잘 드러내지 않아 무심해 보이지만, 주변을 세심하게 살피고 자신의 감정보다 책임과 타인의 안전을 우선합니다.',
  },
  {
    id: 'geonwoo',
    name: '백건우',
    role: '청령관 학생 · 카페 고요 아르바이트생',
    affiliation: '백씨 가문 세습무 · 청령관 고등부',
    image: ASSETS.baekGeonwoo,
    imageAlt: '짙은 청색 두루마기와 흰 셔츠 차림으로 환도에 손을 얹고 미소 짓는 17세 백건우의 초상',
    metaLine: '남 · 17세 · 178cm · 산신령 · 환도',
    specs: {
      gender: '남성',
      age: '17세 (백지윤과 이란성 쌍둥이)',
      species: '인간 (세습무 · 백씨 가문)',
      physique: '178cm · 슬렌더 · 갈색 머리 · 짙은 갈색 눈',
      temperament: 'ENFP · 7w6 · sx-so · 729 · 혼돈 선',
      deityOrStatus: '주신 산신령 · 청령관 재학',
      weapon: '환도 (고정) · 기동·변칙 검술',
    },
    appearance:
      '178cm의 슬렌더한 체형에 부드러운 갈색 머리와 짙은 갈색 눈을 지녔습니다. 부드럽고 친근한 인상으로, 공식 임무 시 청령관 고등부의 짙은 청색 두루마기와 운동화를 착용합니다.',
    personality:
      '장난기와 능글맞음, 자연스러운 애교가 배어 있는 활발한 성격입니다. 친화력이 뛰어나고 분위기를 밝게 만들지만, 눈치가 빠르고 상황 판단이 정확합니다.',
  },
  {
    id: 'jiyoon',
    name: '백지윤',
    role: '청령관 학생 · 카페 고요 아르바이트생',
    affiliation: '백씨 가문 세습무 · 청령관 고등부',
    image: ASSETS.baekJiyoon,
    imageAlt: '허리까지 내려오는 갈색 장발에 짙은 청색 두루마기를 입고 환도를 쥔 17세 백지윤의 초상',
    metaLine: '여 · 17세 · 165cm · 산신령 · 환도',
    specs: {
      gender: '여성',
      age: '17세 (백건우와 이란성 쌍둥이)',
      species: '인간 (세습무 · 백씨 가문)',
      physique: '165cm · 슬렌더하고 탄탄한 체형 · 허리까지 오는 윤기 있는 갈색 장발',
      temperament: 'ESTJ · 3w2 · so-sp · 361 · 질서 선',
      deityOrStatus: '주신 산신령 · 청령관 재학',
      weapon: '환도 (고정) · 정밀·연속 검술 및 협공',
    },
    appearance:
      '허리까지 내려오는 윤기 있는 갈색 장발과 짙은 갈색 눈, 예쁘고 단정한 이목구비를 지녔습니다. 꾸준한 운동으로 다져진 탄탄한 체형과 밝고 생기 있는 인상이 특징입니다.',
    personality:
      '밝고 당당하며 똑부러집니다. 영리하고 주관이 뚜렷해 솔직하게 의사를 밝히며, 사교적인 친화력과 강한 책임감을 함께 갖추고 있습니다.',
  },
  {
    id: 'wolyeong',
    name: '월영',
    role: '독립 상위 신령 · 도깨비',
    affiliation: '무소속 · 변덕스러운 상위 신격',
    image: ASSETS.wolyeong,
    imageAlt: '검은색 위주 은백색 투톤 머리와 붉은 눈동자를 지닌 도깨비 월영이 청백색 도깨비불을 피워 올리는 초상',
    metaLine: '남 · 약 350세 (외형 20대 초반) · 182cm · 도깨비 · 청백색 도깨비불',
    specs: {
      gender: '남성 (외형 20대 초반)',
      age: '약 350세',
      species: '도깨비 (독립적 상위 신령)',
      physique: '182cm · 슬렌더 · 창백한 피부 · 흑/은백 투톤 머리 · 붉은 눈',
      temperament: 'ENTP · 7w8 · sx-sp · 784 · 혼돈 중립',
      deityOrStatus: '상위 신령 · 인간 윤리 초월',
      weapon: '청백색 도깨비불 · 현실 왜곡 · 하사 무구(기본 월도)',
    },
    appearance:
      '창백한 피부에 검은색 위주 은백색 투톤 머리, 선명한 붉은 눈과 일반 동공을 지녔습니다. 권능 사용 시 붉은 안광과 세로 동공이 나타나며, 힘에 비례해 은백색 비중이 늘어납니다.',
    personality:
      '오만하고 건방지며 변덕스럽고 장난기가 많습니다. 자신의 힘을 절대적으로 신뢰해 타인을 얕보며, 자존심이 강해 패배나 잘못을 쉽게 인정하지 않습니다.',
  },
];

export const MEMORIAL_RECORDS: MemorialRecord[] = [
  {
    id: 'yoojin',
    name: '이유진',
    yearOfPassing: '2016년 작고',
    ageAtPassing: '향년 31세',
    classification: '여 · 강신무 · 성수청 소속',
    incident: '2016년 강철 사건',
    initial: '유',
    summary:
      '털털하고 당당한 성격의 강신무이자 성수청 소속 국무당. 백시헌의 동갑내기 소꿉친구이자 한연우와 함께 활동한 동료였습니다.',
    legacy:
      '주변의 소문과 달리 시헌과는 연애감정 없는 가장 깊은 절친이었으며, 시헌의 성적 지향과 짝사랑을 온전히 이해하고 비밀을 지켜주었습니다. 백시헌은 지금도 이유진이 남긴 인연과 책임을 지키기 위해 살아갑니다.',
  },
  {
    id: 'yeonwoo',
    name: '한연우',
    yearOfPassing: '2004년 작고',
    ageAtPassing: '향년 19세',
    classification: '남 · 강신무 · 청령관 출신',
    incident: '2004년 어둑시니 봉인 희생',
    initial: '연',
    summary:
      '고아원 출신으로 고등학교 1학년에 청령관에 입학한 내성적이고 여린 성정의 강신무. 시헌, 유진과 함께 청령관 시절을 보냈습니다.',
    legacy:
      '백시헌과 서로를 짝사랑했으나 끝내 서로의 마음을 알지 못한 채 2004년 어둑시니 봉인을 위해 스스로를 희생했습니다. 사후 유품을 정리하며 연우의 마음을 알게 된 시헌은 그의 목걸이를 평생 지니고 다닙니다.',
  },
];
