import React, { useRef, useState } from 'react';
import styles from '../styles/styles';

const popularWebtoons = [
  { id: 1, title: '그로스 마케터', thumbnail: '📊', rating: 9.8, description: '데이터 기반 마케팅 전략 수립', category: '마케팅', badge: 'HOT' },
  { id: 101, title: '프론트엔드 개발자', thumbnail: '💻', rating: 9.5, description: 'React로 UI 개발하기', category: 'IT·개발', badge: 'NEW' },
  { id: 201, title: 'UI/UX 디자이너', thumbnail: '🎨', rating: 9.3, description: '사용자 경험 디자인', category: '디자인', badge: null },
  { id: 301, title: 'PM (프로덕트 매니저)', thumbnail: '📋', rating: 9.6, description: '제품 기획 및 관리', category: '기획', badge: null }
];

const webtoonsByCategory = {
  marketing: [
    { id: 1, title: '그로스 마케터 김민수', thumbnail: '📊', description: '신입 마케터의 첫 데이터 분석', episodes: '1화', rating: 9.8, views: '12.5K', character: '김민수' },
    { id: 2, title: '퍼포먼스 마케터 이서연', thumbnail: '💰', description: '광고비 최적화로 ROI 2배 달성', episodes: '1화', rating: 0, views: '-', character: '이서연' },
    { id: 3, title: '브랜드 마케터 박준호', thumbnail: '🎨', description: '리브랜딩 프로젝트 성공기', episodes: '준비중', rating: 0, views: '-', character: '박준호' },
    { id: 4, title: '콘텐츠 마케터 최유진', thumbnail: '✍️', description: '바이럴 콘텐츠 제작 노하우', episodes: '준비중', rating: 0, views: '-', character: '최유진' },
    { id: 5, title: 'SNS 마케터 정하늘', thumbnail: '📱', description: '인스타그램으로 매출 3배 증가', episodes: '준비중', rating: 0, views: '-', character: '정하늘' }
  ],
  it: [
    { id: 101, title: '프론트엔드 개발자 김태희', thumbnail: '💻', description: 'React로 첫 프로젝트 완성', episodes: '준비중', rating: 0, views: '-', character: '김태희' },
    { id: 102, title: '백엔드 개발자 이동현', thumbnail: '⚙️', description: 'API 설계부터 배포까지', episodes: '준비중', rating: 0, views: '-', character: '이동현' },
    { id: 103, title: 'DevOps 엔지니어 박상민', thumbnail: '🔧', description: 'CI/CD 파이프라인 구축기', episodes: '준비중', rating: 0, views: '-', character: '박상민' },
    { id: 104, title: '데이터 엔지니어 최지원', thumbnail: '📊', description: '빅데이터 파이프라인 설계', episodes: '준비중', rating: 0, views: '-', character: '최지원' },
    { id: 105, title: 'AI 엔지니어 정민석', thumbnail: '🤖', description: '첫 머신러닝 모델 배포', episodes: '준비중', rating: 0, views: '-', character: '정민석' }
  ],
  design: [
    { id: 201, title: 'UI/UX 디자이너 강수아', thumbnail: '🎨', description: '사용자 경험 개선 프로젝트', episodes: '준비중', rating: 0, views: '-', character: '강수아' },
    { id: 202, title: '그래픽 디자이너 윤재희', thumbnail: '🖼️', description: '브랜드 비주얼 제작기', episodes: '준비중', rating: 0, views: '-', character: '윤재희' },
    { id: 203, title: 'BX 디자이너 서현우', thumbnail: '🏢', description: '브랜드 경험 디자인', episodes: '준비중', rating: 0, views: '-', character: '서현우' },
    { id: 204, title: '모션 디자이너 한예린', thumbnail: '🎬', description: '인터랙티브 모션 제작', episodes: '준비중', rating: 0, views: '-', character: '한예린' },
    { id: 205, title: '3D 디자이너 조민재', thumbnail: '🎮', description: '3D 캐릭터 모델링', episodes: '준비중', rating: 0, views: '-', character: '조민재' }
  ],
  planning: [
    { id: 301, title: 'PM 권도윤', thumbnail: '📋', description: '첫 프로덕트 론칭 성공기', episodes: '준비중', rating: 0, views: '-', character: '권도윤' },
    { id: 302, title: '서비스 기획자 나지훈', thumbnail: '💡', description: '서비스 개선으로 MAU 50% 증가', episodes: '준비중', rating: 0, views: '-', character: '나지훈' },
    { id: 303, title: 'BM 기획자 송유나', thumbnail: '💼', description: '수익모델 설계 프로젝트', episodes: '준비중', rating: 0, views: '-', character: '송유나' },
    { id: 304, title: '데이터 분석가 안서진', thumbnail: '📈', description: '데이터로 인사이트 찾기', episodes: '준비중', rating: 0, views: '-', character: '안서진' },
    { id: 305, title: '전략 기획자 임재현', thumbnail: '🎯', description: '비즈니스 전략 수립기', episodes: '준비중', rating: 0, views: '-', character: '임재현' }
  ],
  education: [
    { id: 401, title: '초등 교사 장민서', thumbnail: '👩‍🏫', description: '첫 학급 운영 도전기', episodes: '준비중', rating: 0, views: '-', character: '장민서' },
    { id: 402, title: '중등 교사 전우진', thumbnail: '📚', description: '학생들과 소통하는 법', episodes: '준비중', rating: 0, views: '-', character: '전우진' },
    { id: 403, title: '학원 강사 최다은', thumbnail: '✏️', description: '수능 1등급 만들기', episodes: '준비중', rating: 0, views: '-', character: '최다은' },
    { id: 404, title: '온라인 강사 표지훈', thumbnail: '🎥', description: '온라인 강의 제작 노하우', episodes: '준비중', rating: 0, views: '-', character: '표지훈' },
    { id: 405, title: '교육 기획자 하은비', thumbnail: '📖', description: '교육 콘텐츠 설계', episodes: '준비중', rating: 0, views: '-', character: '하은비' }
  ],
  finance: [
    { id: 501, title: '회계사 고준혁', thumbnail: '💵', description: '재무제표 작성 실무', episodes: '준비중', rating: 0, views: '-', character: '고준혁' },
    { id: 502, title: '세무사 곽민지', thumbnail: '📝', description: '세무 컨설팅 프로젝트', episodes: '준비중', rating: 0, views: '-', character: '곽민지' },
    { id: 503, title: '재무 분석가 구태양', thumbnail: '📉', description: '기업 재무분석 보고서', episodes: '준비중', rating: 0, views: '-', character: '구태양' },
    { id: 504, title: '투자 분석가 남현주', thumbnail: '💹', description: '투자 종목 분석 실전', episodes: '준비중', rating: 0, views: '-', character: '남현주' },
    { id: 505, title: '펀드매니저 노승아', thumbnail: '💼', description: '포트폴리오 운용 전략', episodes: '준비중', rating: 0, views: '-', character: '노승아' }
  ],
  sales: [
    { id: 601, title: 'B2B 영업 도시현', thumbnail: '🤝', description: '첫 대기업 계약 성사', episodes: '준비중', rating: 0, views: '-', character: '도시현' },
    { id: 602, title: 'B2C 영업 류정민', thumbnail: '🛍️', description: '고객 니즈 파악 노하우', episodes: '준비중', rating: 0, views: '-', character: '류정민' },
    { id: 603, title: 'IT 영업 문채원', thumbnail: '💼', description: 'SaaS 솔루션 영업 성공기', episodes: '준비중', rating: 0, views: '-', character: '문채원' },
    { id: 604, title: '해외 영업 박경호', thumbnail: '🌏', description: '글로벌 클라이언트 확보', episodes: '준비중', rating: 0, views: '-', character: '박경호' },
    { id: 605, title: '영업 기획 배수진', thumbnail: '📊', description: '영업 전략 수립 프로젝트', episodes: '준비중', rating: 0, views: '-', character: '배수진' }
  ],
  hr: [
    { id: 701, title: '채용 담당자 서민기', thumbnail: '👔', description: '100명 채용 프로젝트', episodes: '준비중', rating: 0, views: '-', character: '서민기' },
    { id: 702, title: 'HR 기획자 손유림', thumbnail: '📋', description: '인사제도 개편 성공기', episodes: '준비중', rating: 0, views: '-', character: '손유림' },
    { id: 703, title: '교육 담당 신동욱', thumbnail: '🎓', description: '온보딩 프로그램 설계', episodes: '준비중', rating: 0, views: '-', character: '신동욱' },
    { id: 704, title: '노무 전문가 양지영', thumbnail: '⚖️', description: '노무관리 실무 가이드', episodes: '준비중', rating: 0, views: '-', character: '양지영' },
    { id: 705, title: 'HRD 전문가 오세훈', thumbnail: '📈', description: '리더십 교육 프로그램', episodes: '준비중', rating: 0, views: '-', character: '오세훈' }
  ],
  consulting: [
    { id: 801, title: '경영 컨설턴트 우진아', thumbnail: '💡', description: '중소기업 혁신 컨설팅', episodes: '준비중', rating: 0, views: '-', character: '우진아' },
    { id: 802, title: 'IT 컨설턴트 유승호', thumbnail: '💻', description: '디지털 전환 프로젝트', episodes: '준비중', rating: 0, views: '-', character: '유승호' },
    { id: 803, title: '전략 컨설턴트 윤서아', thumbnail: '🎯', description: '신규 사업 전략 수립', episodes: '준비중', rating: 0, views: '-', character: '윤서아' },
    { id: 804, title: 'HR 컨설턴트 이강민', thumbnail: '👥', description: '조직문화 개선 프로젝트', episodes: '준비중', rating: 0, views: '-', character: '이강민' },
    { id: 805, title: '재무 컨설턴트 임다혜', thumbnail: '💰', description: '재무구조 개선 컨설팅', episodes: '준비중', rating: 0, views: '-', character: '임다혜' }
  ],
  content: [
    { id: 901, title: '영상 PD 장현석', thumbnail: '🎬', description: 'OTT 콘텐츠 제작 도전기', episodes: '준비중', rating: 0, views: '-', character: '장현석' },
    { id: 902, title: '작가 전수민', thumbnail: '✍️', description: '베스트셀러 집필 과정', episodes: '준비중', rating: 0, views: '-', character: '전수민' },
    { id: 903, title: '유튜버 정하윤', thumbnail: '📹', description: '구독자 10만 달성기', episodes: '준비중', rating: 0, views: '-', character: '정하윤' },
    { id: 904, title: '에디터 조예진', thumbnail: '📰', description: '편집 실무 노하우', episodes: '준비중', rating: 0, views: '-', character: '조예진' },
    { id: 905, title: '방송 작가 최서연', thumbnail: '📺', description: '예능 프로그램 기획', episodes: '준비중', rating: 0, views: '-', character: '최서연' }
  ]
};

const categoryNames = {
  marketing: '📢 마케팅',
  it: '💻 IT·개발',
  design: '🎨 디자인',
  planning: '📋 기획',
  education: '🎓 교육',
  finance: '💰 회계·재무',
  sales: '🤝 영업',
  hr: '👔 인사',
  consulting: '💡 컨설팅',
  content: '🎬 콘텐츠'
};

function HomePage({ setView }) {
  const [scrollPosition, setScrollPosition] = useState(0);
  const scrollContainerRef = useRef(null);

  const scroll = (direction) => {
    if (scrollContainerRef.current) {
      const scrollAmount = 350;
      const newPosition = direction === 'left'
        ? scrollPosition - scrollAmount
        : scrollPosition + scrollAmount;

      scrollContainerRef.current.scrollTo({
        left: newPosition,
        behavior: 'smooth'
      });
      setScrollPosition(newPosition);
    }
  };

  return (
    <>
      <section style={{
        background: 'linear-gradient(135deg, #667eea 0%, #764ba2 100%)',
        padding: '4rem 0',
        color: '#fff',
        textAlign: 'center'
      }}>
        <div style={styles.container}>
          <h1 style={{
            fontSize: '2.5rem',
            fontWeight: '800',
            margin: '0 0 1rem 0',
            textShadow: '2px 2px 4px rgba(0,0,0,0.2)'
          }}>
            당신의 첫 출근, 저희가 먼저 함께할게요.
          </h1>
          <p style={{
            fontSize: '1.2rem',
            opacity: 0.95,
            margin: 0,
            fontWeight: '500'
          }}>
            실제 현업과 가장 가까운 직무 체험으로 직무에 대한 궁금증을 해결하세요.
          </p>
        </div>
      </section>

      <section style={{ backgroundColor: '#fff', padding: '3rem 0 2rem 0' }}>
        <div style={styles.container}>
          <div style={{
            display: 'flex',
            justifyContent: 'space-between',
            alignItems: 'center',
            marginBottom: '1.5rem'
          }}>
            <h2 style={{
              fontSize: '1.8rem',
              fontWeight: '700',
              margin: 0,
              color: '#333',
              display: 'flex',
              alignItems: 'center',
              gap: '0.5rem'
            }}>
              <span style={{ fontSize: '1.5rem' }}>🔥</span>
              현재 인기있는 직무 스토리
            </h2>
          </div>

          <div style={{
            display: 'flex',
            gap: '1.5rem',
            overflowX: 'auto',
            paddingBottom: '1rem',
            scrollbarWidth: 'thin'
          }}>
            {popularWebtoons.map((webtoon) => (
              <div
                key={webtoon.id}
                onClick={() => {
                  if (webtoon.id === 1) {
                    setView({ page: 'episodes', jobId: webtoon.id, jobTitle: webtoon.title });
                  } else {
                    alert('준비 중인 콘텐츠입니다!');
                  }
                }}
                style={{
                  minWidth: '280px',
                  backgroundColor: '#fff',
                  borderRadius: '12px',
                  overflow: 'hidden',
                  cursor: 'pointer',
                  boxShadow: '0 4px 12px rgba(0,0,0,0.1)',
                  transition: 'all 0.3s ease',
                  position: 'relative'
                }}
                onMouseEnter={(e) => {
                  e.currentTarget.style.transform = 'translateY(-8px)';
                  e.currentTarget.style.boxShadow = '0 8px 24px rgba(0,0,0,0.15)';
                }}
                onMouseLeave={(e) => {
                  e.currentTarget.style.transform = 'translateY(0)';
                  e.currentTarget.style.boxShadow = '0 4px 12px rgba(0,0,0,0.1)';
                }}
              >
                {webtoon.badge && (
                  <div style={{
                    position: 'absolute',
                    top: '10px',
                    left: '10px',
                    backgroundColor: webtoon.badge === 'HOT' ? '#ff4757' : '#52c41a',
                    color: '#fff',
                    padding: '0.3rem 0.8rem',
                    borderRadius: '20px',
                    fontSize: '0.75rem',
                    fontWeight: 'bold',
                    zIndex: 1
                  }}>
                    {webtoon.badge}
                  </div>
                )}

                <div style={{
                  width: '100%',
                  height: '180px',
                  background: 'linear-gradient(135deg, #667eea 0%, #764ba2 100%)',
                  display: 'flex',
                  alignItems: 'center',
                  justifyContent: 'center',
                  fontSize: '5rem'
                }}>
                  {webtoon.thumbnail}
                </div>

                <div style={{ padding: '1.25rem' }}>
                  <div style={{
                    display: 'flex',
                    alignItems: 'center',
                    gap: '0.5rem',
                    marginBottom: '0.5rem'
                  }}>
                    <span style={{
                      fontSize: '0.8rem',
                      color: '#667eea',
                      fontWeight: '600',
                      backgroundColor: '#f0f4ff',
                      padding: '0.2rem 0.6rem',
                      borderRadius: '4px'
                    }}>
                      {webtoon.category}
                    </span>
                    <div style={{
                      display: 'flex',
                      alignItems: 'center',
                      gap: '0.25rem'
                    }}>
                      <span style={{ color: '#ffa502', fontSize: '1rem' }}>⭐</span>
                      <span style={{ fontSize: '0.9rem', fontWeight: '700', color: '#333' }}>
                        {webtoon.rating}
                      </span>
                    </div>
                  </div>

                  <h3 style={{
                    fontSize: '1.1rem',
                    fontWeight: '700',
                    margin: '0 0 0.5rem 0',
                    color: '#333'
                  }}>
                    {webtoon.title}
                  </h3>

                  <p style={{
                    fontSize: '0.9rem',
                    color: '#666',
                    margin: 0,
                    lineHeight: 1.4
                  }}>
                    {webtoon.description}
                  </p>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      <section style={{ backgroundColor: '#f9fafb', padding: '4rem 0' }}>
        <div style={styles.container}>
          <div style={{
            display: 'flex',
            justifyContent: 'space-between',
            alignItems: 'center',
            marginBottom: '2rem'
          }}>
            <h2 style={{
              fontSize: '2rem',
              fontWeight: '700',
              margin: 0,
              color: '#1a1a1a'
            }}>
              직무별 체험하기
            </h2>

            <div style={{ display: 'flex', gap: '0.5rem' }}>
              <button
                onClick={() => scroll('left')}
                style={{
                  width: '40px',
                  height: '40px',
                  borderRadius: '50%',
                  border: '2px solid #667eea',
                  backgroundColor: '#fff',
                  color: '#667eea',
                  fontSize: '1.2rem',
                  cursor: 'pointer',
                  display: 'flex',
                  alignItems: 'center',
                  justifyContent: 'center',
                  transition: 'all 0.3s ease'
                }}
                onMouseEnter={(e) => {
                  e.currentTarget.style.backgroundColor = '#667eea';
                  e.currentTarget.style.color = '#fff';
                }}
                onMouseLeave={(e) => {
                  e.currentTarget.style.backgroundColor = '#fff';
                  e.currentTarget.style.color = '#667eea';
                }}
              >
                ←
              </button>
              <button
                onClick={() => scroll('right')}
                style={{
                  width: '40px',
                  height: '40px',
                  borderRadius: '50%',
                  border: '2px solid #667eea',
                  backgroundColor: '#fff',
                  color: '#667eea',
                  fontSize: '1.2rem',
                  cursor: 'pointer',
                  display: 'flex',
                  alignItems: 'center',
                  justifyContent: 'center',
                  transition: 'all 0.3s ease'
                }}
                onMouseEnter={(e) => {
                  e.currentTarget.style.backgroundColor = '#667eea';
                  e.currentTarget.style.color = '#fff';
                }}
                onMouseLeave={(e) => {
                  e.currentTarget.style.backgroundColor = '#fff';
                  e.currentTarget.style.color = '#667eea';
                }}
              >
                →
              </button>
            </div>
          </div>

          <div
            ref={scrollContainerRef}
            style={{
              display: 'flex',
              gap: '1.5rem',
              overflowX: 'auto',
              paddingBottom: '1rem',
              scrollbarWidth: 'none',
              msOverflowStyle: 'none'
            }}
          >
            {Object.entries(webtoonsByCategory).map(([category, webtoons]) => (
              <div key={category} style={{
                minWidth: '280px',
                flex: '0 0 280px',
                backgroundColor: '#fff',
                borderRadius: '16px',
                padding: '1.5rem',
                boxShadow: '0 2px 12px rgba(0,0,0,0.06)'
              }}>
                <div style={{
                  marginBottom: '1.25rem',
                  paddingBottom: '0.75rem',
                  borderBottom: '2px solid #f0f0f0'
                }}>
                  <h3 style={{
                    fontSize: '1.2rem',
                    fontWeight: '700',
                    margin: 0,
                    color: '#1a1a1a',
                    display: 'flex',
                    alignItems: 'center',
                    gap: '0.5rem'
                  }}>
                    {categoryNames[category]}
                  </h3>
                </div>

                <div style={{
                  display: 'flex',
                  flexDirection: 'column',
                  gap: '0.75rem'
                }}>
                  {webtoons.slice(0, 3).map((webtoon) => (
                    <div
                      key={webtoon.id}
                      onClick={() => {
                        if (webtoon.id === 1) {
                          setView({ page: 'episodes', jobId: webtoon.id, jobTitle: webtoon.title });
                        } else {
                          alert('준비 중인 콘텐츠입니다!');
                        }
                      }}
                      style={{
                        backgroundColor: '#fff',
                        borderRadius: '10px',
                        overflow: 'hidden',
                        cursor: 'pointer',
                        transition: 'all 0.3s ease',
                        border: '1px solid #e8e8e8',
                        boxShadow: '0 2px 8px rgba(0,0,0,0.04)'
                      }}
                      onMouseEnter={(e) => {
                        e.currentTarget.style.transform = 'translateY(-4px)';
                        e.currentTarget.style.boxShadow = '0 8px 16px rgba(102, 126, 234, 0.15)';
                        e.currentTarget.style.borderColor = '#667eea';
                      }}
                      onMouseLeave={(e) => {
                        e.currentTarget.style.transform = 'translateY(0)';
                        e.currentTarget.style.boxShadow = '0 2px 8px rgba(0,0,0,0.04)';
                        e.currentTarget.style.borderColor = '#e8e8e8';
                      }}
                    >
                      <div style={{
                        width: '100%',
                        height: '140px',
                        background: 'linear-gradient(135deg, #667eea 0%, #764ba2 100%)',
                        display: 'flex',
                        alignItems: 'center',
                        justifyContent: 'center',
                        fontSize: '3.5rem',
                        position: 'relative'
                      }}>
                        {webtoon.thumbnail}
                        {webtoon.id === 1 && (
                          <div style={{
                            position: 'absolute',
                            top: '8px',
                            right: '8px',
                            backgroundColor: '#ff4757',
                            color: '#fff',
                            padding: '0.25rem 0.6rem',
                            borderRadius: '12px',
                            fontSize: '0.7rem',
                            fontWeight: 'bold'
                          }}>
                            NEW
                          </div>
                        )}
                      </div>

                      <div style={{ padding: '0.875rem' }}>
                        <h4 style={{
                          fontSize: '0.95rem',
                          fontWeight: '600',
                          margin: '0 0 0.4rem 0',
                          color: '#1a1a1a'
                        }}>
                          {webtoon.title}
                        </h4>
                        <p style={{
                          fontSize: '0.8rem',
                          color: '#666',
                          margin: '0 0 0.5rem 0',
                          lineHeight: 1.4,
                          overflow: 'hidden',
                          textOverflow: 'ellipsis',
                          display: '-webkit-box',
                          WebkitLineClamp: 2,
                          WebkitBoxOrient: 'vertical'
                        }}>
                          {webtoon.description}
                        </p>

                        <div style={{
                          display: 'flex',
                          alignItems: 'center',
                          justifyContent: 'space-between',
                          fontSize: '0.75rem',
                          color: '#999'
                        }}>
                          <span>{webtoon.episodes}</span>
                          {webtoon.rating > 0 && (
                            <div style={{ display: 'flex', alignItems: 'center', gap: '0.25rem' }}>
                              <span style={{ color: '#ffa502' }}>⭐</span>
                              <span style={{ color: '#333', fontWeight: '600' }}>{webtoon.rating}</span>
                            </div>
                          )}
                        </div>
                      </div>
                    </div>
                  ))}
                </div>

                <button
                  onClick={(e) => {
                    e.stopPropagation();
                    setView({ page: 'category', category });
                  }}
                  style={{
                    width: '100%',
                    marginTop: '1rem',
                    padding: '0.75rem',
                    backgroundColor: '#fff',
                    border: '2px solid #667eea',
                    borderRadius: '8px',
                    color: '#667eea',
                    fontSize: '0.9rem',
                    fontWeight: '600',
                    cursor: 'pointer',
                    transition: 'all 0.3s ease'
                  }}
                  onMouseEnter={(e) => {
                    e.currentTarget.style.backgroundColor = '#667eea';
                    e.currentTarget.style.color = '#fff';
                  }}
                  onMouseLeave={(e) => {
                    e.currentTarget.style.backgroundColor = '#fff';
                    e.currentTarget.style.color = '#667eea';
                  }}
                >
                  더보기 →
                </button>
              </div>
            ))}
          </div>
        </div>
      </section>
    </>
  );
}

export default HomePage;
