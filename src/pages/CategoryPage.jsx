import React from 'react';
import styles from '../styles/styles';

function CategoryPage({ category, setView }) {
  const webtoonsByCategory = {
    marketing: [
      { id: 1, title: '그로스 마케터 김민수의 이야기', thumbnail: '📊', description: '신입 마케터의 첫 데이터 분석', episodes: '1화', rating: 9.8, views: '12.5K', character: '김민수' },
      { id: 2, title: '퍼포먼스 마케터 이서연의 이야기', thumbnail: '💰', description: '광고비 최적화로 ROI 2배 달성', episodes: '1화', rating: 0, views: '-', character: '이서연' },
      { id: 3, title: '브랜드 마케터 박준호의 이야기', thumbnail: '🎨', description: '리브랜딩 프로젝트 성공기', episodes: '준비중', rating: 0, views: '-', character: '박준호' },
      { id: 4, title: '콘텐츠 마케터 최유진의 이야기', thumbnail: '✍️', description: '바이럴 콘텐츠 제작 노하우', episodes: '준비중', rating: 0, views: '-', character: '최유진' },
      { id: 5, title: 'SNS 마케터 정하늘의 이야기', thumbnail: '📱', description: '인스타그램으로 매출 3배 증가', episodes: '준비중', rating: 0, views: '-', character: '정하늘' }
    ],
    it: [
      { id: 101, title: '프론트엔드', thumbnail: '💻', description: 'React UI 개발', episodes: '준비중', rating: 0, views: '-' },
      { id: 102, title: '백엔드', thumbnail: '⚙️', description: 'API 설계 및 구현', episodes: '준비중', rating: 0, views: '-' },
      { id: 103, title: 'DevOps', thumbnail: '🔧', description: 'CI/CD 파이프라인', episodes: '준비중', rating: 0, views: '-' },
      { id: 104, title: '데이터 엔지니어', thumbnail: '📈', description: '데이터 파이프라인', episodes: '준비중', rating: 0, views: '-' },
      { id: 105, title: 'AI/ML', thumbnail: '🤖', description: '인공지능 모델 개발', episodes: '준비중', rating: 0, views: '-' }
    ],
    design: [
      { id: 201, title: 'UI/UX', thumbnail: '🎨', description: '사용자 경험 디자인', episodes: '준비중', rating: 0, views: '-' },
      { id: 202, title: '그래픽', thumbnail: '🖼️', description: '비주얼 제작', episodes: '준비중', rating: 0, views: '-' },
      { id: 203, title: 'BX', thumbnail: '🏢', description: '브랜드 경험', episodes: '준비중', rating: 0, views: '-' },
      { id: 204, title: '모션', thumbnail: '🎬', description: '모션 그래픽', episodes: '준비중', rating: 0, views: '-' },
      { id: 205, title: '3D', thumbnail: '🎮', description: '3D 모델링', episodes: '준비중', rating: 0, views: '-' }
    ],
    planning: [
      { id: 301, title: 'PM', thumbnail: '📋', description: '제품 기획 및 관리', episodes: '준비중', rating: 0, views: '-' },
      { id: 302, title: '서비스 기획', thumbnail: '💡', description: '서비스 기획 개선', episodes: '준비중', rating: 0, views: '-' },
      { id: 303, title: 'BM 기획', thumbnail: '💼', description: '비즈니스 모델', episodes: '준비중', rating: 0, views: '-' },
      { id: 304, title: '데이터 분석', thumbnail: '📊', description: '인사이트 도출', episodes: '준비중', rating: 0, views: '-' },
      { id: 305, title: '전략 기획', thumbnail: '🎯', description: '비즈니스 전략', episodes: '준비중', rating: 0, views: '-' }
    ],
    education: [
      { id: 401, title: '초등 교사', thumbnail: '🍎', description: '초등 교육 전문', episodes: '준비중', rating: 0, views: '-' },
      { id: 402, title: '중등 교사', thumbnail: '📚', description: '중등 교육 전문', episodes: '준비중', rating: 0, views: '-' },
      { id: 403, title: '학원 강사', thumbnail: '✏️', description: '입시 및 보습', episodes: '준비중', rating: 0, views: '-' },
      { id: 404, title: '온라인 강사', thumbnail: '🎥', description: '온라인 교육', episodes: '준비중', rating: 0, views: '-' },
      { id: 405, title: '교육 기획자', thumbnail: '📖', description: '교육 콘텐츠 기획', episodes: '준비중', rating: 0, views: '-' }
    ],
    finance: [
      { id: 501, title: '회계사', thumbnail: '💵', description: '재무제표 작성', episodes: '준비중', rating: 0, views: '-' },
      { id: 502, title: '세무사', thumbnail: '📝', description: '세무 컨설팅', episodes: '준비중', rating: 0, views: '-' },
      { id: 503, title: '재무 분석가', thumbnail: '📉', description: '재무 분석 및 전략', episodes: '준비중', rating: 0, views: '-' },
      { id: 504, title: '투자 분석가', thumbnail: '💹', description: '투자 전략 수립', episodes: '준비중', rating: 0, views: '-' },
      { id: 505, title: '펀드매니저', thumbnail: '💼', description: '자산 운용 관리', episodes: '준비중', rating: 0, views: '-' }
    ],
    sales: [
      { id: 601, title: 'B2B 영업', thumbnail: '🤝', description: '기업 대상 영업', episodes: '준비중', rating: 0, views: '-' },
      { id: 602, title: 'B2C 영업', thumbnail: '🛍️', description: '소비자 대상 영업', episodes: '준비중', rating: 0, views: '-' },
      { id: 603, title: 'IT 영업', thumbnail: '💼', description: 'IT 솔루션 영업', episodes: '준비중', rating: 0, views: '-' },
      { id: 604, title: '해외 영업', thumbnail: '🌏', description: '글로벌 세일즈', episodes: '준비중', rating: 0, views: '-' },
      { id: 605, title: '영업 기획', thumbnail: '📊', description: '영업 전략 수립', episodes: '준비중', rating: 0, views: '-' }
    ],
    hr: [
      { id: 701, title: '채용 담당자', thumbnail: '👔', description: '인재 채용 및 관리', episodes: '준비중', rating: 0, views: '-' },
      { id: 702, title: 'HR 기획', thumbnail: '📋', description: '인사 제도 기획', episodes: '준비중', rating: 0, views: '-' },
      { id: 703, title: '교육 담당', thumbnail: '🎓', description: '직원 교육 프로그램', episodes: '준비중', rating: 0, views: '-' },
      { id: 704, title: '노무 전문가', thumbnail: '⚖️', description: '노무 관리', episodes: '준비중', rating: 0, views: '-' },
      { id: 705, title: 'HRD', thumbnail: '📈', description: '인적자원 개발', episodes: '준비중', rating: 0, views: '-' }
    ],
    consulting: [
      { id: 801, title: '경영 컨설턴트', thumbnail: '💡', description: '경영 전략 컨설팅', episodes: '준비중', rating: 0, views: '-' },
      { id: 802, title: 'IT 컨설턴트', thumbnail: '💻', description: 'IT 시스템 컨설팅', episodes: '준비중', rating: 0, views: '-' },
      { id: 803, title: '전략 컨설턴트', thumbnail: '🎯', description: '비즈니스 전략', episodes: '준비중', rating: 0, views: '-' },
      { id: 804, title: 'HR 컨설턴트', thumbnail: '👥', description: '인사 컨설팅', episodes: '준비중', rating: 0, views: '-' },
      { id: 805, title: '재무 컨설턴트', thumbnail: '💰', description: '재무 전략 자문', episodes: '준비중', rating: 0, views: '-' }
    ],
    content: [
      { id: 901, title: '영상 PD', thumbnail: '🎬', description: '영상 콘텐츠 제작', episodes: '준비중', rating: 0, views: '-' },
      { id: 902, title: '작가', thumbnail: '✍️', description: '콘텐츠 작가', episodes: '준비중', rating: 0, views: '-' },
      { id: 903, title: '유튜버', thumbnail: '📹', description: '유튜브 크리에이터', episodes: '준비중', rating: 0, views: '-' },
      { id: 904, title: '에디터', thumbnail: '📰', description: '콘텐츠 편집', episodes: '준비중', rating: 0, views: '-' },
      { id: 905, title: '방송 작가', thumbnail: '📺', description: '방송 콘텐츠 기획', episodes: '준비중', rating: 0, views: '-' }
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

  const webtoons = webtoonsByCategory[category] || [];
  const categoryName = categoryNames[category] || '직무';

  return (
    <div style={{ backgroundColor: '#f9fafb', minHeight: '100vh', paddingTop: '2rem', paddingBottom: '4rem' }}>
      <div style={styles.container}>
        <div style={{ marginBottom: '2rem' }}>
          <button
            onClick={() => setView({ page: 'home' })}
            style={{
              background: 'none',
              border: 'none',
              color: '#667eea',
              fontSize: '1rem',
              cursor: 'pointer',
              marginBottom: '1rem',
              display: 'flex',
              alignItems: 'center',
              gap: '0.25rem'
            }}
          >
            ← 홈으로 돌아가기
          </button>
          <h1 style={{ fontSize: '2.5rem', fontWeight: '700', margin: 0 }}>{categoryName}</h1>
          <p style={{ marginTop: '0.5rem', color: '#666', fontSize: '1.1rem' }}>
            해당 직무의 웹툰 시리즈를 만나보세요.
          </p>
        </div>

        <div style={{ display: 'grid', gap: '1.5rem', gridTemplateColumns: 'repeat(auto-fit, minmax(260px, 1fr))' }}>
          {webtoons.map((webtoon) => (
            <div
              key={webtoon.id}
              style={{
                backgroundColor: '#fff',
                borderRadius: '16px',
                border: '1px solid #f0f0f0',
                padding: '2rem',
                display: 'flex',
                flexDirection: 'column',
                gap: '1.5rem',
                boxShadow: '0 10px 30px rgba(102, 126, 234, 0.08)'
              }}
            >
              <div style={{ fontSize: '3rem', textAlign: 'center' }}>{webtoon.thumbnail}</div>
              <div>
                <h3 style={{ fontSize: '1.3rem', margin: '0 0 0.5rem 0' }}>{webtoon.title}</h3>
                <p style={{ margin: 0, color: '#666', lineHeight: 1.6 }}>{webtoon.description}</p>
              </div>

              <div style={{
                display: 'grid',
                gap: '0.75rem',
                gridTemplateColumns: 'repeat(2, minmax(0, 1fr))',
                fontSize: '0.9rem',
                color: '#666'
              }}>
                <div>
                  <div style={{ color: '#999', marginBottom: '0.25rem' }}>에피소드</div>
                  <strong>{webtoon.episodes}</strong>
                </div>
                <div>
                  <div style={{ color: '#999', marginBottom: '0.25rem' }}>주인공</div>
                  <strong>{webtoon.character || '-'}</strong>
                </div>
                <div>
                  <div style={{ color: '#999', marginBottom: '0.25rem' }}>평점</div>
                  <strong>{webtoon.rating ? `${webtoon.rating.toFixed(1)} / 10` : '-'}</strong>
                </div>
                <div>
                  <div style={{ color: '#999', marginBottom: '0.25rem' }}>조회수</div>
                  <strong>{webtoon.views}</strong>
                </div>
              </div>

              <button
                onClick={() => setView({ page: 'experience', id: webtoon.id, episodeId: 1 })}
                style={{
                  ...styles.startButton,
                  background: 'linear-gradient(135deg, #667eea 0%, #764ba2 100%)',
                  border: 'none'
                }}
              >
                체험 시작하기
              </button>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
}

export default CategoryPage;
