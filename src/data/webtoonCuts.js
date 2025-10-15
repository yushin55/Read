export const webtoonCutsEpisode1 = [
  {
    image: '/webtoon/mc-cut-01.png',
    text: '입사 첫 주, 김민수는 첫 번째 캠페인 데이터를 넘겨받았습니다. KPI는 신규 회원 800명과 ROAS 250%였습니다.'
  },
  {
    image: '/webtoon/mc-cut-02.png',
    text: '박성장 팀장은 "민수 씨, 이번 주 안에 전체 퍼널을 정리해서 공유해 주세요"라며 기대 어린 미소를 지었습니다.'
  },
  {
    image: '/webtoon/mc-cut-03.png',
    text: '민수는 유입부터 전환까지의 데이터를 정리하며 어느 지표에 집중해야 할지 고민하기 시작했습니다.'
  },
  {
    image: '/webtoon/mc-cut-04.png',
    text: '데이터를 살펴보던 민수는 특정 날짜의 전환율이 급격히 떨어진 것을 발견했습니다.'
  },
  {
    image: '/webtoon/mc-cut-05.png',
    text: '팀장에게 공유하기 전, 핵심 지표를 먼저 점검해 보기로 했습니다.',
    hasTask: true,
    taskNumber: 1
  },
  {
    image: '/webtoon/mc-cut-06.png',
    text: '핵심 KPI와 타겟이 명확해야 후속 액션이 빠르게 진행될 수 있다는 사실을 떠올렸습니다.',
    hasTask: true,
    taskNumber: 2
  },
  {
    image: '/webtoon/mc-cut-07.png',
    text: '이제 채널별 성과를 비교하며 어떤 매체를 강화할지 전략을 세울 차례입니다.',
    hasTask: true,
    taskNumber: 3
  },
  {
    image: '/webtoon/mc-cut-08.png',
    text: '모든 분석을 마친 민수는 팀 전체 회의에서 공유할 최종 보고서를 작성하려 합니다.',
    hasTask: true,
    taskNumber: 4
  }
];

export const webtoonCutsEpisode2 = [
  {
    image: '/webtoon/mc-cut-09.png',
    text: '두 번째 주, 민수는 다음 달 3,000만원 예산을 맡아 옴니채널 캠페인을 준비하게 되었습니다.'
  },
  {
    image: '/webtoon/mc-cut-10.png',
    text: '브랜드 인지도와 신규 전환을 동시에 잡아야 하는 상황에서 우선순위 설정이 관건이었습니다.'
  },
  {
    image: '/webtoon/mc-cut-11.png',
    text: '채널별 제안을 정리하다 팀이 집중해야 할 KPI를 먼저 정리하기로 했습니다.',
    task: {
      type: 'priority',
      title: '캠페인 우선순위 정하기',
      description: '다음 달 예산 3,000만원으로 브랜드 인지도와 신규 가입자 확보를 동시에 달성해야 합니다. 어떤 KPI 조합이 가장 합리적인지 선택하세요.',
      options: [
        { id: 1, text: 'ROAS 200%, 신규 가입자 600명', isCorrect: false },
        { id: 2, text: 'ROAS 250%, 신규 가입자 800명', isCorrect: true },
        { id: 3, text: 'ROAS 300%, 신규 가입자 400명', isCorrect: false }
      ],
      explanation: '현재 브랜드 인지도와 전환이 모두 필요하므로 ROAS 250% 수준을 유지하면서 신규 가입자 800명을 확보하는 균형 잡힌 목표가 가장 현실적입니다.'
    }
  },
  {
    image: '/webtoon/mc-cut-12.png',
    text: '우선순위를 정한 민수는 대행사에 캠페인 요청 메일을 작성하기 시작했습니다.'
  },
  {
    image: '/webtoon/mc-cut-13.png',
    text: '민수는 예산 배분, 목표 ROAS, 소재 방향까지 빠짐없이 적어야 한다는 것을 잘 알고 있습니다.',
    task: {
      type: 'email',
      title: '광고 대행사 요청 메일 작성',
      description: '다음 달 캠페인을 위한 요청 메일을 작성하세요. 예산, 목표, 일정, 소재 방향이 모두 포함되어야 합니다.',
      emailTemplate: {
        to: 'agency@adpartner.co.kr',
        subject: '[캠페인 요청] 3월 온·오프 통합 캠페인 집행안 공유 요청',
        body: ''
      },
      requiredElements: [
        '총 예산 및 목표 ROAS',
        '채널별 예산 배분',
        '소재 기획 방향',
        '캠페인 일정'
      ],
      sampleData: {
        totalBudget: '3,000만원',
        targetROAS: '250%',
        channels: [
          { name: '카카오 DA', budget: '900만원', ratio: '30%' },
          { name: '메타 광고', budget: '1,200만원', ratio: '40%' },
          { name: '네이버 SA', budget: '900만원', ratio: '30%' }
        ],
        creative: '배너 3종, 카드뉴스 1세트, 릴스 영상 1편',
        timeline: '3월 1일~3월 28일 (사전 준비 기간 포함)'
      }
    }
  },
  {
    image: '/webtoon/mc-cut-14.png',
    text: '이제 경영진 보고용 캠페인 리포트를 작성해야 합니다. 핵심 지표와 인사이트를 빠짐없이 담아야 하죠.'
  },
  {
    image: '/webtoon/mc-cut-15.png',
    text: '민수는 매체별 성과 요약과 다음 액션 플랜까지 구조화된 보고서를 준비하기로 했습니다.',
    task: {
      type: 'report',
      title: '캠페인 리포트 작성',
      description: '전주 캠페인 결과를 정리해 팀장에게 보고하세요. 매체별 성과, 핵심 인사이트, 다음 액션을 포함해야 합니다.',
      template: {
        sections: [
          {
            name: '1. 핵심 성과 요약',
            fields: [
              { key: 'summary', label: '성과 요약', placeholder: '주요 성과와 KPI 달성 여부를 간략히 작성' },
              { key: 'growth', label: '전주 대비 변화', placeholder: '전주 대비 개선된 지표를 중심으로 작성' }
            ]
          },
          {
            name: '2. 매체별 분석',
            fields: [
              { key: 'kakao', label: '카카오 DA', placeholder: '도달, CTR, 전환 성과 등을 정리' },
              { key: 'meta', label: '메타 광고', placeholder: '참여율, 전환비용, 주요 인사이트 등을 정리' },
              { key: 'naver', label: '네이버 SA', placeholder: '키워드 성과와 전환 지표를 정리' }
            ]
          },
          {
            name: '3. 다음 액션',
            fields: [
              { key: 'nextStep', label: '다음 주 실행 계획', placeholder: '강화할 채널, 실험 아이디어 등을 작성' }
            ]
          }
        ]
      },
      checklist: [
        '핵심 KPI 달성 여부 명확히 기재',
        '채널별 성과 비교 포함',
        '다음 액션은 구체적인 실행안으로 작성'
      ],
      sampleAnswer: {
        summary: '전주 대비 신규 가입자 18% 증가, ROAS 248% 달성으로 목표 근접',
        growth: '카카오 DA CTR 0.6%→0.9% 상승, 메타 전환비용 12% 감소',
        kakao: '도달 120만, CTR 0.9%, 전환수 420건, 주중 타임슬롯이 성과 견인',
        meta: '스토리텔링 소재가 CVR 2.1%로 최고 성과, 리타겟팅 성과 우수',
        naver: '브랜드 키워드 ROAS 320%, 롱테일 키워드 신규 전환 140건',
        nextStep: '메타 예산 10% 증액, 카카오 A/B 테스트 진행, 네이버 신규 키워드 확장'
      }
    }
  },
  {
    image: '/webtoon/mc-cut-16.png',
    text: '모든 자료를 정리한 민수는 "이번에도 성장했다"는 자신감을 안고 회의실로 향했습니다.'
  }
];

export const webtoonCutsEpisode3 = [
  {
    text: '',
    image: '/webtoon/mc-cut-17.png'
  },
  {
    text: '',
    image: '/webtoon/mc-cut-18.png'
  },
  {
    text: '',
    image: '/webtoon/mc-cut-19.png',
    task: {
      type: 'creative',
      title: '카카오 DA 배너 소재 기획',
      description: '카카오 디스플레이 광고(DA)는 배너 중심으로 비주얼이 강력해야 합니다. CTA 버튼과 직관적인 메시지를 포함한 배너 소재를 기획하세요.',
      requirements: [
        '강력한 비주얼 이미지 또는 일러스트',
        '명확한 CTA 버튼 (예: 지금 가입하기, 더 알아보기)',
        '직관적이고 짧은 메시지 (10자 이내)',
        '프로모션 혜택 강조'
      ],
      template: {
        bannerSize: '320x100 (모바일 배너)',
        fields: [
          { name: '메인 카피', placeholder: '최대 10자의 임팩트 있는 문구', maxLength: 10 },
          { name: '서브 카피', placeholder: '부가 설명 (최대 20자)', maxLength: 20 },
          { name: 'CTA 버튼 텍스트', placeholder: '행동 유도 문구 (최대 8자)', maxLength: 8 },
          { name: '비주얼 컨셉', placeholder: '어떤 이미지/색상을 사용할지 설명', maxLength: 50 },
          { name: '타겟 메시지', placeholder: '누구에게 어떤 혜택을 강조할지', maxLength: 50 }
        ]
      },
      sampleAnswer: {
        mainCopy: '첫 구매 50% 할인',
        subCopy: '신규 회원 전용 특별 혜택',
        ctaButton: '지금 가입',
        visualConcept: '밝은 파스텔 톤, 선물 상자 이미지, 20대 여성 모델',
        targetMessage: '20대 여성 겨냥, 트렌디한 패션 아이템 할인 강조'
      },
      explanation: '카카오 DA는 짧은 시간에 시선을 사로잡아야 하므로 강렬한 비주얼과 간결한 메시지, 명확한 CTA가 핵심입니다.'
    }
  },
  {
    text: '',
    image: '/webtoon/mc-cut-20.png',
    task: {
      type: 'storytelling',
      title: '메타 광고 스토리텔링 소재 기획',
      description: '메타(페이스북/인스타그램) 광고는 영상이나 카드뉴스 같은 스토리텔링 소재가 효과적입니다. 타겟별로 다른 버전의 스토리텔링 콘텐츠를 기획하세요.',
      targetGroups: [
        { name: '20대 여성', interests: '패션, 뷰티, 라이프스타일' },
        { name: '30대 남성', interests: 'IT기기, 취미, 자기계발' },
        { name: '40대 주부', interests: '육아, 살림, 건강' }
      ],
      contentTypes: ['영상 (15-30초)', '카드뉴스 (5-8장)', '단일 이미지 + 긴 텍스트'],
      template: {
        fields: [
          { name: '타겟 선택', type: 'select', options: ['20대 여성', '30대 남성', '40대 주부'] },
          { name: '콘텐츠 형식', type: 'select', options: ['영상 (15-30초)', '카드뉴스 (5-8장)', '단일 이미지 + 긴 텍스트'] },
          { name: '스토리 구성', placeholder: '도입-전개-결말 형식으로 스토리 흐름 작성', maxLength: 200 },
          { name: '핵심 메시지', placeholder: '타겟에게 전달할 핵심 가치', maxLength: 50 },
          { name: '감정 소구 포인트', placeholder: '어떤 감정을 자극할지', maxLength: 50 }
        ]
      },
      sampleAnswers: [
        {
          target: '20대 여성',
          contentType: '카드뉴스 (5-8장)',
          story: '1장: 출근길 지하철 (고민하는 표정)\n2장: "오늘 뭐 입지?" 매일 반복\n3장: 트렌디한 옷장 공개\n4장: 합리적 가격에 스타일 완성\n5장: 자신감 넘치는 출근길\n6장: 지금 가입하면 50% 할인',
          message: '합리적 가격으로 트렌디한 스타일 완성',
          emotion: '공감(패션 고민) → 희망(해결책) → 자신감(결과)'
        },
        {
          target: '30대 남성',
          contentType: '영상 (15-30초)',
          story: '업무 중 느린 노트북에 답답해하는 모습 → 새 제품 언박싱 → 빠른 성능 체험 → 여유로운 업무 → "똑똑한 선택" 메시지',
          message: '생산성 향상과 스마트한 자기 투자',
          emotion: '불편함(문제) → 설렘(기대) → 만족(성과)'
        }
      ],
      explanation: '메타 광고는 스토리로 감정을 자극하고 공감을 이끌어내는 것이 중요합니다. 타겟별 관심사와 라이프스타일에 맞춰 차별화된 콘텐츠를 제작해야 합니다.'
    }
  },
  {
    text: '',
    image: '/webtoon/mc-cut-21.png',
    task: {
      type: 'keyword',
      title: '네이버 SA 키워드 전략 수립',
      description: '네이버 검색광고(SA)는 키워드가 승부처입니다. 타겟이 자주 검색하는 키워드를 중심으로 광고 그룹을 구성하세요.',
      keywordCategories: [
        { name: '브랜드 키워드', example: '우리 브랜드명, 경쟁사 브랜드명' },
        { name: '제품 키워드', example: '제품명, 제품 카테고리' },
        { name: '목적 키워드', example: '구매하기, 추천, 비교' },
        { name: '롱테일 키워드', example: '구체적이고 긴 검색어 조합' }
      ],
      template: {
        product: '온라인 패션 쇼핑몰',
        targetKeywords: 30,
        fields: [
          { name: '브랜드 키워드', placeholder: '5-10개', type: 'textarea' },
          { name: '제품 키워드', placeholder: '10-15개', type: 'textarea' },
          { name: '목적 키워드', placeholder: '5-10개', type: 'textarea' },
          { name: '롱테일 키워드', placeholder: '10-15개', type: 'textarea' },
          { name: '제외 키워드', placeholder: '광고비 낭비를 막기 위한 키워드', type: 'textarea' }
        ]
      },
      sampleAnswer: {
        brand: '패션몰, 패션쇼핑, 스타일샵, 트렌디몰, 패션플랫폼',
        product: '여성의류, 남성의류, 원피스, 청바지, 니트, 코트, 셔츠, 블라우스, 스커트, 데님',
        purpose: '의류 구매, 옷 추천, 패션 쇼핑, 스타일링, 코디 추천, 데일리룩, 오피스룩',
        longtail: '20대 여성 데일리룩, 출근룩 추천, 데이트 코디, 겨울 니트 추천, 청바지 핏 좋은 브랜드, 가성비 좋은 여성의류, 트렌디한 남성 셔츠',
        exclude: '무료, 공짜, 중고, 대여, 도매'
      },
      tips: [
        '타겟의 검색 의도 파악 (정보 검색 vs 구매 의도)',
        '시즌별 트렌드 키워드 반영',
        '지역명 + 제품 조합 (예: 강남 여성의류)',
        '경쟁사 분석을 통한 키워드 발굴'
      ],
      explanation: '검색광고는 사용자가 능동적으로 찾는 키워드에 노출되므로, 타겟의 검색 패턴과 의도를 정확히 파악하는 것이 핵심입니다.'
    }
  },
  {
    text: '',
    image: '/webtoon/mc-cut-22.png',
    task: {
      type: 'campaign-execution',
      title: '매체별 캠페인 집행안 작성',
      description: '카카오 DA, 메타, 네이버 SA 각 매체별로 목표, 예산, 소재를 바탕으로 한 최종 캠페인 집행안을 작성하세요.',
      channels: [
        { name: '카카오 DA', focus: '배너 비주얼', budget: 30 },
        { name: '메타 광고', focus: '스토리텔링', budget: 40 },
        { name: '네이버 SA', focus: '키워드 타겟팅', budget: 30 }
      ],
      totalBudget: '3,000만원',
      campaignPeriod: '4주',
      template: {
        sections: [
          {
            name: '카카오 DA 집행안',
            fields: [
              { label: '목표', placeholder: 'CTR, 브랜드 인지도 등' },
              { label: '예산', placeholder: '900만원 (30%)' },
              { label: '소재 컨셉', placeholder: '배너 디자인 방향' },
              { label: '타겟팅', placeholder: '연령, 성별, 관심사' },
              { label: '성과 지표', placeholder: 'CTR, 도달 범위 등' }
            ]
          },
          {
            name: '메타 광고 집행안',
            fields: [
              { label: '목표', placeholder: '참여율, 전환수 등' },
              { label: '예산', placeholder: '1,200만원 (40%)' },
              { label: '소재 컨셉', placeholder: '스토리텔링 콘텐츠 유형' },
              { label: '타겟팅', placeholder: '상세 타겟 설정' },
              { label: '성과 지표', placeholder: '참여율, 전환율 등' }
            ]
          },
          {
            name: '네이버 SA 집행안',
            fields: [
              { label: '목표', placeholder: '전환수, ROAS 등' },
              { label: '예산', placeholder: '900만원 (30%)' },
              { label: '키워드 전략', placeholder: '핵심 키워드 그룹' },
              { label: '광고 문구', placeholder: '제목/설명 방향' },
              { label: '성과 지표', placeholder: '전환율, ROAS 등' }
            ]
          }
        ]
      },
      checklist: [
        '각 매체별 KPI가 명확히 설정되었는가?',
        '타겟팅 전략이 구체적인가?',
        '소재 기획 방향이 브랜드 메시지와 일치하는가?',
        '예산 배분이 목표와 일치하는가?'
      ],
      explanation: '매체별로 강점이 다르므로, 역할을 명확히 정의하고 시너지 있게 운영하는 것이 중요합니다.'
    }
  }
];

export const webtoonCutsEpisode4 = [
  {
    text: '',
    image: '/webtoon/mc-cut-23.png'
  },
  {
    text: '',
    image: '/webtoon/mc-cut-24.png',
    task: {
      type: 'dashboard-build',
      title: '광고 효율 대시보드 구축',
      description: '운영 중인 카카오, 메타, 네이버 광고의 핵심 지표를 한눈에 볼 수 있도록 대시보드를 설계하고 구성하세요. 각 매체별로 어떤 지표가 중요한지 파악하여 배치해야 합니다.',
      dashboardComponents: [
        {
          id: 'metric-cards',
          name: '핵심 지표 카드',
          description: '매체별 주요 KPI를 한눈에 보여주는 요약 카드',
          required: true
        },
        {
          id: 'performance-chart',
          name: '성과 추이 차트',
          description: '일별/주별 트렌드를 시각화한 그래프',
          required: true
        },
        {
          id: 'media-comparison',
          name: '매체 비교 테이블',
          description: '카카오/메타/네이버의 지표를 비교하는 표',
          required: true
        }
      ],
      questions: [
        {
          id: 1,
          question: '대시보드에 우선적으로 배치해야 할 3가지 핵심 지표를 선택하세요.',
          type: 'multiple',
          options: [
            { id: 1, text: 'CTR', isCorrect: true },
            { id: 2, text: 'CVR', isCorrect: true },
            { id: 3, text: 'ROAS', isCorrect: true },
            { id: 4, text: '노출수', isCorrect: false },
            { id: 5, text: '광고비', isCorrect: false }
          ],
          correctCount: 3,
          explanation: 'CTR은 광고 소재 매력도, CVR은 구매 유도 효과, ROAS는 전체적인 수익성을 나타내는 핵심 KPI입니다.'
        },
        {
          id: 2,
          question: '대시보드 레이아웃을 구성하는 올바른 순서(위 → 아래)를 선택하세요.',
          type: 'single',
          options: [
            { id: 1, text: '핵심 지표 카드 → 매체별 비교 테이블 → 성과 추이 차트', isCorrect: false },
            { id: 2, text: '핵심 지표 카드 → 성과 추이 차트 → 매체별 비교 테이블', isCorrect: true },
            { id: 3, text: '성과 추이 차트 → 매체별 비교 테이블 → 핵심 지표 카드', isCorrect: false }
          ],
          explanation: '가장 중요한 KPI를 맨 위에 배치하고, 추세를 보여주는 차트를 중간에, 세부 비교 테이블을 아래에 두는 것이 효율적입니다.'
        }
      ]
    }
  },
  {
    text: '',
    image: '/webtoon/mc-cut-25.png',
    task: {
      type: 'dashboard-analysis',
      title: '대시보드 성과 분석 및 리포트',
      description: '최근 4주의 광고 데이터를 기반으로 성과를 분석하고 인사이트를 도출하세요.',
      dashboardData: {
        kakao: {
          name: '카카오 비즈보드',
          summary: '브랜드 인지도와 클릭 유도에 강점',
          metrics: [
            { label: '노출수', value: '1,200,000' },
            { label: '클릭수', value: '36,000' },
            { label: 'CTR', value: '3.0%' },
            { label: '전환수', value: '480' },
            { label: 'ROAS', value: '260%' }
          ],
          weeklyTrend: [
            { day: '월', ctr: 2.5, roas: 240 },
            { day: '화', ctr: 2.8, roas: 250 },
            { day: '수', ctr: 3.1, roas: 265 },
            { day: '목', ctr: 3.4, roas: 275 },
            { day: '금', ctr: 3.6, roas: 285 }
          ]
        },
        meta: {
          name: '메타 광고',
          summary: '스토리텔링 소재로 전환율 개선',
          metrics: [
            { label: '노출수', value: '980,000' },
            { label: '클릭수', value: '41,200' },
            { label: 'CTR', value: '4.2%' },
            { label: '전환수', value: '820' },
            { label: 'ROAS', value: '380%' }
          ],
          weeklyTrend: [
            { day: '월', cvr: 1.8, roas: 350 },
            { day: '화', cvr: 2.0, roas: 360 },
            { day: '수', cvr: 2.2, roas: 375 },
            { day: '목', cvr: 2.4, roas: 390 },
            { day: '금', cvr: 2.6, roas: 405 }
          ]
        },
        naver: {
          name: '네이버 SA',
          summary: '키워드 타겟팅으로 효율 극대화',
          metrics: [
            { label: '노출수', value: '650,000' },
            { label: '클릭수', value: '28,800' },
            { label: 'CTR', value: '4.4%' },
            { label: '전환수', value: '700' },
            { label: 'ROAS', value: '360%' }
          ],
          keywordInsights: [
            { keyword: '여성 데일리룩', roas: 420 },
            { keyword: '남성 오피스룩', roas: 380 },
            { keyword: '겨울 니트 추천', roas: 410 }
          ]
        }
      },
      questions: [
        {
          id: 1,
          question: '3개 매체의 성과 데이터를 비교하여 우선 순위를 정하세요.',
          type: 'short-answer',
          placeholder: '예: 1) 메타 광고, 2) 네이버 SA, 3) 카카오 비즈보드'
        },
        {
          id: 2,
          question: '카카오 비즈보드의 CTR과 ROAS가 주중에 더 높은 이유를 설명하세요.',
          type: 'long-answer',
          placeholder: '주중과 주말의 미디어 소비 패턴 차이를 고려하여 분석'
        },
        {
          id: 3,
          question: '대시보드에 추가하면 좋은 지표나 모듈을 제안하세요.',
          type: 'long-answer',
          placeholder: '예: 전환 퍼널, 소재별 성과, 리타겟팅 성과 등'
        }
      ]
    }
  },
  {
    text: '',
    image: '/webtoon/mc-cut-26.png',
    task: {
      type: 'monthly-report',
      title: '월간 광고 성과 보고서 작성',
      description: '카카오는 클릭 중심, 메타는 전환 강점이라는 흐름을 정리하여 월간 광고 성과 보고서를 작성하세요.',
      monthlyData: {
        kakao: {
          totalBudget: 8000000,
          totalClicks: 38400,
          totalConversions: 488,
          totalRevenue: 23200000,
          avgCTR: 2.7,
          avgCVR: 1.27,
          avgROAS: 290,
          strength: '클릭 유도 강점',
          insight: '배너 소재의 시각적 임팩트가 강해 높은 CTR 달성. 디스플레이 광고 특성상 브랜드 인지도 제고에 효과적.'
        },
        meta: {
          totalBudget: 8800000,
          totalClicks: 41200,
          totalConversions: 870,
          totalRevenue: 33400000,
          avgCTR: 3.05,
          avgCVR: 2.11,
          avgROAS: 380,
          strength: '전환 달성 강점',
          insight: '스토리텔링 콘텐츠와 정교한 타겟팅으로 높은 CVR 달성. 실제 매출 기여도가 가장 높음.'
        },
        naver: {
          totalBudget: 7200000,
          totalClicks: 28800,
          totalConversions: 720,
          totalRevenue: 28800000,
          avgCTR: 4.2,
          avgCVR: 2.5,
          avgROAS: 400,
          strength: '검색 의도 기반',
          insight: '구매 의도가 명확한 키워드 타겟팅으로 가장 높은 ROAS 달성. 전환율도 우수.'
        }
      },
      reportTemplate: {
        sections: [
          {
            name: '1. 캠페인 개요',
            fields: [
              { label: '총 집행 예산', key: 'totalBudget' },
              { label: '캠페인 기간', value: '4주 (1개월)' },
              { label: '주요 목표', placeholder: '매출 증대 및 신규 고객 확보' }
            ]
          },
          {
            name: '2. 매체별 성과 요약',
            subsections: [
              {
                name: '카카오 비즈보드',
                fields: [
                  { label: '핵심 강점', value: '클릭 유도 (CTR 2.7%)' },
                  { label: '주요 성과', placeholder: '높은 CTR로 브랜드 인지도 제고' },
                  { label: '개선 방향', placeholder: '전환율 향상을 위한 랜딩페이지 최적화' }
                ]
              },
              {
                name: '메타 광고',
                fields: [
                  { label: '핵심 강점', value: '전환 달성 (CVR 2.11%)' },
                  { label: '주요 성과', placeholder: '가장 많은 전환수와 매출 기여' },
                  { label: '개선 방향', placeholder: '예산 증액 및 타겟 확장' }
                ]
              },
              {
                name: '네이버 SA',
                fields: [
                  { label: '핵심 강점', value: '높은 ROAS (400%)' },
                  { label: '주요 성과', placeholder: '검색 의도 기반 높은 효율' },
                  { label: '개선 방향', placeholder: '롱테일 키워드 확대' }
                ]
              }
            ]
          },
          {
            name: '3. 인사이트 및 제언',
            fields: [
              { label: '매체별 역할 정의', placeholder: '카카오-인지도, 메타-전환, 네이버-구매' },
              { label: '예산 재배분 제안', placeholder: '메타 예산 증액 (전환 강점)' },
              { label: '다음 달 전략', placeholder: '매체 시너지 극대화 방안' }
            ]
          }
        ]
      },
      sampleAnswer: {
        overview: {
          totalBudget: '총 2,400만원 (카카오 800만원, 메타 880만원, 네이버 720만원)',
          period: '4주 (1개월)',
          goal: '온라인 매출 확대 및 신규 고객 1,500명 확보'
        },
        kakao: {
          strength: '클릭 유도 강점 - 평균 CTR 2.7%로 배너 소재의 시각적 매력도가 뛰어남',
          performance: '38,400회 클릭 달성, 브랜드 노출 및 인지도 제고에 기여',
          improvement: '클릭 후 이탈률이 높아 랜딩페이지 개선 필요. CTA 버튼 강화 및 프로모션 명확화'
        },
        meta: {
          strength: '전환 달성 강점 - 평균 CVR 2.11%로 실제 구매까지 연결 효과 우수',
          performance: '870건 전환 달성, 전체 매출의 39% 기여 (3,340만원)',
          improvement: '가장 효율적인 채널로 예산 20% 증액 추천. 룩어라이크 타겟 확장'
        },
        naver: {
          strength: '검색 의도 기반 - 평균 ROAS 400%로 가장 높은 투자 효율',
          performance: '720건 전환, 구매 의도가 명확한 사용자 유입',
          improvement: '롱테일 키워드 및 브랜드 키워드 강화로 점유율 확대'
        },
        insight: '카카오는 인지도 제고, 메타는 전환 유도, 네이버는 구매 전환에 특화. 매체별 역할을 명확히 하고 시너지를 극대화하는 전략 필요.',
        recommendation: '메타 예산을 40% → 45%로 증액하고, 카카오 리타겟팅 연동으로 전환율 개선. 네이버 키워드 확장으로 점유율 확대.'
      }
    }
  },
  {
    text: '',
    image: '/webtoon/mc-cut-28.png'
  }
];
