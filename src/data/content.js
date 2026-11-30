// 페이지의 모든 문구 · 숫자 · 사진 경로를 여기에 모아 둠
// 컴포넌트는 이 값을 import해서 props로 받아 그림 (컴포넌트 안에 글자를 직접 쓰지 않기)
// 줄바꿈이 필요한 글은 배열로 나눔 → 컴포넌트에서 줄마다 <br/>
// 사진: 파일은 public/images/에 넣고 src에 '/images/파일이름'을 쓰면 됨. 비어 있으면 회색 상자

// 0. 하단 고정 띠
export const notice =
  '과제용 콘셉트 시안 · 교보문고 공식 사이트가 아닙니다 · 내용은 교보문고 회사소개 페이지를 참고했습니다'

// 1. 헤더 메뉴 (푸터 메뉴도 같이 씀)
export const logo = '교보문고'

export const menus = [
  { label: '회사소개', href: '#about' },
  { label: '비즈니스', href: '#biz' },
  { label: '서비스', href: '#service' },
  { label: '사회공헌', href: '#csr' },
  { label: '비전', href: '#vision' },
  { label: '연혁', href: '#history' },
]

export const lang = 'KOR | ENG'

// 2. 히어로 슬라이드
export const hero = {
  eyebrow: 'SINCE 1980',
  title: ['사람은 책을 만들고,', '책은 사람을 만든다'],
  desc: [
    '교보문고는 모든 사람이 폭넓은 지적·문화적 경험을 통해 스스로 성장하여',
    '소중한 꿈을 이뤄갈 수 있도록 돕습니다.',
  ],
  slides: [
    // 위키미디어 커먼즈 사진 (시안 그대로 픽스). 파일을 받으면 '/images/hero-1.jpg'처럼 바꾸기
    { src: 'https://commons.wikimedia.org/wiki/Special:FilePath/Kyobo_Book_Centre_-_Gwanghwamun_Branch.JPG?width=1920', alt: '교보문고 광화문점' },
    { src: 'https://commons.wikimedia.org/wiki/Special:FilePath/Kyobo_bookstore,_Seoul.jpg?width=1920', alt: '교보문고 매장 내부' },
    { src: 'https://commons.wikimedia.org/wiki/Special:FilePath/Kyobo_Book_Centre_entrance.JPG?width=1920', alt: '교보문고 매장 입구' },
  ],
  scroll: 'SCROLL ↓',
}

// 3. 회사 소개 + 숫자
export const about = {
  eyebrow: 'ABOUT US',
  title: ['1980년,', '광화문 네거리에서 시작한 서점'],
  button: { label: '연혁 보기 →', href: '#history' },
  paragraphs: [
    '대한민국 누구나 쉽게 책을 읽게 하는 일. 교보문고는 그것이 수익을 넘어 가치를 따질 수 없는 일이라고 믿으며 광화문 한가운데 서점을 열었습니다.',
    '지금은 서점의 본질에 충실하면서도 문화와 예술을 나누는 복합문화공간으로, 언제 어디서나 내 서재처럼 책을 만날 수 있는 디지털 서비스로 넓어지고 있습니다.',
  ],
  stats: [
    { number: '1980', unit: '', label: '광화문 서점 개점' },
    { number: '30', unit: '년 연속', label: '한국산업의 고객만족도(KCSI) 대형서점 1위' },
    { number: '19', unit: '년 연속', label: '국가고객만족지수(NCSI) 대형서점 1위' },
    { number: '3', unit: '년 연속', label: '한국서비스품질지수(KS-SQI) 1위' },
  ],
  note: '수상 내역은 2026년 기준',
}

// 4. 비즈니스 (책장)
export const business = {
  eyebrow: 'BUSINESS',
  title: '비즈니스',
  more: { label: '전체 사업 보기 →', href: '#' },
  items: [
    {
      no: '01',
      spine: '#1F7A45', // 닫힌 책등 색 (디자인)
      en: 'Books',
      title: '도서사업',
      desc: '매장은 누구나 편하게 머무는 문화 쉼터, 온라인몰은 편리하게 지식과 문화 콘텐츠를 만나는 곳입니다.',
      image: { src: 'https://commons.wikimedia.org/wiki/Special:FilePath/Kyobo_bookstore,_Seoul.jpg?width=1200', alt: '도서사업 사진' }, // 위키미디어 (픽스)
    },
    {
      no: '02',
      spine: 'linear-gradient(135deg, #5BA829, #1F7A45)', // 닫힌 책등 색 (디자인)
      en: 'Hottracks · 문보장',
      title: '문구·음반 유통',
      desc: '핫트랙스와 문보장에서 문구, 기프트, 음반 등 일상의 취향을 만납니다.',
      image: { src: '', alt: '문구·음반 유통 사진' },
    },
    {
      no: '03',
      spine: 'radial-gradient(circle at 70% 30%, #2F8F5B, #0E1A14 70%)', // 닫힌 책등 색 (디자인)
      en: 'eBook · sam',
      title: '전자책',
      desc: "국내 최초 전자책 구독서비스 'sam'부터 오디오북, 전자도서관까지 스마트한 독서를 이끕니다.",
      image: { src: '', alt: '전자책 사진' },
    },
    {
      no: '04',
      spine: 'radial-gradient(circle at 30% 40%, #4F6FA8, #13284C 75%)', // 닫힌 책등 색 (디자인)
      en: 'Publishing · 북다',
      title: '출판',
      desc: "베스트셀러와 300여 종이 넘는 콘텐츠를 낸 경험으로 문화 전문 출판 브랜드 '북다'를 운영합니다.",
      image: { src: '', alt: '출판 사진' },
    },
    {
      no: '05',
      spine: '#1B3A6B', // 닫힌 책등 색 (디자인)
      en: 'Reading Tree',
      title: '독서 컨설팅',
      desc: '교보문고 리딩트리가 기업의 가치와 역량에 맞춘 독서 경영 컨설팅을 제공합니다.',
      image: { src: '', alt: '독서 컨설팅 사진' },
    },
  ],
}

// 5. 서비스 (캐러셀)
export const service = {
  eyebrow: 'SERVICE',
  title: ['서점에서 시작해,', '지식에서 문화로 넓어지는 경험'],
  cards: [
    {
      title: '바로드림',
      desc: '온라인에서 주문하고 매장에서 바로 찾는 픽업 서비스',
      image: { src: '', alt: '바로드림 사진' },
    },
    {
      title: '교보아트스페이스',
      desc: "2015년 문을 연 '서점 속 예술공간', 누구나 무료로 관람",
      image: { src: 'https://commons.wikimedia.org/wiki/Special:FilePath/Kyobo_Book_Centre_entrance.JPG?width=1400', alt: '교보아트스페이스 사진' }, // 위키미디어 (픽스)
    },
    {
      title: '강연 프로그램',
      desc: "대표 강연 브랜드 '보라쇼', '명강의 Big10', '트렌드 프리뷰'",
      image: { src: '', alt: '강연 프로그램 사진' },
    },
  ],
  startIndex: 1, // 처음에 가운데 올 카드 (0부터 셈 → 교보아트스페이스)
}

// 6. 사회공헌 (지그재그)
export const csr = {
  eyebrow: 'SOCIAL CONTRIBUTION',
  title: '사회공헌',
  more: { label: '사회공헌 더 보기 →', href: '#' },
  rows: [
    {
      art: ['손으로 쓰는', '한 줄의 힘'],   // 사진 대신 들어가는 글자 그림
      tone: 'light', // 글자 그림 색: light(밝은 회색) · navy(남색)
      caption: { title: '손글쓰기문화확산캠페인', sub: '손글씨 공모전' },
      heading: '손글씨의 가치를 다시 쓰다',
      text: '손글씨가 낯설고 어려운 시대, 교보문고는 손글씨 공모전을 통해 아름다운 손글씨 문화를 넓히고 있습니다.',
      button: { label: '자세히 보기 →', href: '#' },
    },
    {
      art: ['책이 닿지 않는 곳까지'],
      tone: 'navy',
      caption: { title: '행복 Dream 도서관', sub: '독서 환경 취약 아동 지원' },
      heading: '지식과 나눔의 선순환',
      text: "SK이노베이션, 세이브더칠드런과 함께 독서 환경이 어려운 아이들을 위한 '행복 Dream 도서관'을 운영하고, 문구 기부로 나눔을 이어 갑니다.",
      button: { label: '자세히 보기 →', href: '#' },
    },
  ],
}

// 7. 비전 (광화문글판)
export const vision = {
  tag: 'VISION',
  en: 'Books & Beyond',
  title: '고객가치를 확대하는 지식문화 선도기업',
  values: ['도전과 창의', '고객 중심', '정직과 성실'],
  buttons: [
    { label: '가까운 매장 찾기 →', href: '#', variant: 'white' },
    { label: '온라인으로 둘러보기 →', href: '#', variant: 'outlineLight' },
  ],
}

// 8. 연혁 (가로 카드)
export const history = {
  eyebrow: 'HISTORY',
  title: '회사 연혁',
  more: { label: '연혁 전체 보기 →', href: '#' },
  items: [
    { year: '1980', title: ['광화문에', '서점을 열다'], memo: '"사람은 책을 만들고 책은 사람을 만든다"', color: '#1F7A45' },
    { year: '2013', title: ['국내 최초', 'eBook 회원제', "서비스 'sam'"], memo: '2월 시행', color: '#1B3A6B' },
    { year: '2015', title: ['광화문점 리뉴얼,', '교보아트스페이스', '개관'], memo: '11월 카우리 테이블 설치', color: '#2F8F5B' },
    { year: '2020', title: ['창립', '40주년'], memo: '9월 eBook 단말기 sam 7.8 출시', color: '#3D4A5C' },
    { year: '2023', title: ['교보문고·', '교보핫트랙스', '법인 통합'], memo: '7월', color: '#5E8C2F' },
    { year: '2026', title: ['수원점 오픈'], memo: '7월 · KCSI 대형서점·온라인서점 동시 1위', color: '#1F7A45' },
  ],
}

// 9. 푸터 (메뉴는 위 menus를 같이 씀)
export const footer = {
  familySite: 'FAMILY SITE',
  info: ['회사 정보 · 고객센터 · 이용약관 · 개인정보처리방침', '과제용 콘셉트 시안 · 교보문고 공식 사이트가 아닙니다'],
  copyright: '© 2026 과제용 시안',
  // TODO: 작가명 · 라이선스는 각 위키미디어 파일 페이지에서 확인해 적기
  credits: '사진 출처: 위키미디어 커먼즈 · 광화문점(Kyobo_Book_Centre_-_Gwanghwamun_Branch.JPG) · 매장 입구(Kyobo_Book_Centre_entrance.JPG) · 매장 내부(Kyobo_bookstore,_Seoul.jpg)',
  top: 'TOP',
}
