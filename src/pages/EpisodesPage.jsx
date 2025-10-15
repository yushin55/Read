import React from 'react';
import styles from '../styles/styles';

const episodes = [
  { id: 1, title: '그로스 마케터 김민수', description: '신입 마케터의 첫 출근날, 데이터 분석 업무를 맡다', thumbnail: '📊', duration: '약 15분' },
  { id: 2, title: '그로스 마케터 김민수', description: '마케팅 캠페인 실전 투입! 첫 성과를 만들다', thumbnail: '🚀', duration: '약 10분' },
  { id: 3, title: '그로스 마케터 김민수', description: 'A/B 테스트로 성과 2배 달성하기', thumbnail: '📈', duration: '약 10분' },
  { id: 4, title: '그로스 마케터 김민수', description: '팀 리더로 성장하는 법', thumbnail: '👔', duration: '약 10분' }
];

function EpisodesPage({ jobId, jobTitle, setView }) {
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
              gap: '0.5rem'
            }}
          >
            ← 홈으로 돌아가기
          </button>
          <h1 style={{ fontSize: '2.5rem', fontWeight: '700', margin: '0 0 0.5rem 0', color: '#1a1a1a' }}>
            📊 {jobTitle}
          </h1>
          <p style={{ fontSize: '1.1rem', color: '#666', margin: 0 }}>
            여러 마케터들의 실제 업무 스토리를 체험해보세요
          </p>
        </div>

        <div style={{
          display: 'flex',
          flexDirection: 'column',
          gap: '1.5rem'
        }}>
          {episodes.map((episode) => (
            <div
              key={episode.id}
              onClick={() => {
                if (episodes.some(({ id }) => id === episode.id)) {
                  setView({ page: 'experience', id: jobId, episodeId: episode.id });
                } else {
                  alert('준비 중인 에피소드입니다!');
                }
              }}
              style={{
                backgroundColor: '#fff',
                borderRadius: '12px',
                padding: '1.5rem',
                cursor: 'pointer',
                transition: 'all 0.3s ease',
                border: '1px solid #e8e8e8',
                boxShadow: '0 2px 8px rgba(0,0,0,0.04)',
                display: 'flex',
                gap: '1.5rem',
                alignItems: 'center'
              }}
              onMouseEnter={(e) => {
                e.currentTarget.style.transform = 'translateX(8px)';
                e.currentTarget.style.boxShadow = '0 8px 20px rgba(102, 126, 234, 0.15)';
                e.currentTarget.style.borderColor = '#667eea';
              }}
              onMouseLeave={(e) => {
                e.currentTarget.style.transform = 'translateX(0)';
                e.currentTarget.style.boxShadow = '0 2px 8px rgba(0,0,0,0.04)';
                e.currentTarget.style.borderColor = '#e8e8e8';
              }}
            >
              <div style={{
                minWidth: '100px',
                width: '100px',
                height: '100px',
                borderRadius: '12px',
                background: 'linear-gradient(135deg, #667eea 0%, #764ba2 100%)',
                display: 'flex',
                flexDirection: 'column',
                alignItems: 'center',
                justifyContent: 'center',
                color: '#fff',
                fontWeight: '700'
              }}>
                <div style={{ fontSize: '3rem' }}>{episode.thumbnail}</div>
                <div style={{ fontSize: '0.9rem' }}>{episode.id}화</div>
              </div>

              <div style={{ flex: 1 }}>
                <h3 style={{
                  fontSize: '1.3rem',
                  fontWeight: '600',
                  margin: '0 0 0.5rem 0',
                  color: '#1a1a1a'
                }}>
                  {episode.id}화 {episode.title}
                </h3>
                <p style={{
                  fontSize: '1rem',
                  color: '#666',
                  margin: '0 0 0.75rem 0',
                  lineHeight: 1.5
                }}>
                  {episode.description}
                </p>
                <div style={{
                  display: 'flex',
                  alignItems: 'center',
                  gap: '1rem',
                  fontSize: '0.9rem',
                  color: '#999'
                }}>
                  <span>⏱️ {episode.duration}</span>
                  <span style={{ color: '#52c41a', fontWeight: '600' }}>✓ 체험 가능</span>
                </div>
              </div>

              <div style={{
                fontSize: '1.5rem',
                color: '#667eea'
              }}>
                →
              </div>
            </div>
          ))}
        </div>

        <div style={{
          marginTop: '3rem',
          backgroundColor: '#fff',
          borderRadius: '12px',
          padding: '2rem',
          border: '1px solid #e8e8e8',
          boxShadow: '0 2px 8px rgba(0,0,0,0.04)'
        }}>
          <h2 style={{ fontSize: '1.8rem', fontWeight: '700', margin: '0 0 1.5rem 0', color: '#1a1a1a' }}>
            💰 구매 옵션
          </h2>

          <div style={{ display: 'flex', gap: '1.5rem', flexWrap: 'wrap' }}>
            <div style={{
              flex: 1,
              minWidth: '280px',
              border: '2px solid #667eea',
              borderRadius: '12px',
              padding: '1.5rem',
              backgroundColor: '#f8f9ff',
              position: 'relative'
            }}>
              <div style={{
                position: 'absolute',
                top: '-12px',
                right: '20px',
                backgroundColor: '#667eea',
                color: '#fff',
                padding: '4px 12px',
                borderRadius: '12px',
                fontSize: '0.85rem',
                fontWeight: '600'
              }}>
                추천
              </div>
              <h3 style={{ fontSize: '1.3rem', fontWeight: '600', margin: '0 0 0.5rem 0', color: '#667eea' }}>
                📦 김민수 스토리 패키지
              </h3>
              <p style={{ fontSize: '0.95rem', color: '#666', margin: '0 0 1rem 0' }}>
                1~4화 전체 세트
              </p>
              <div style={{ fontSize: '2rem', fontWeight: '700', color: '#1a1a1a', margin: '0 0 1rem 0' }}>
                ₩7,000
              </div>
              <ul style={{ fontSize: '0.9rem', color: '#555', margin: '0 0 1rem 0', paddingLeft: '1.2rem' }}>
                <li>4개 에피소드 전체 이용</li>
                <li>모든 과제 및 피드백 제공</li>
                <li>수료증 발급</li>
              </ul>
              <button
                style={{
                  width: '100%',
                  padding: '0.9rem',
                  backgroundColor: '#667eea',
                  color: '#fff',
                  border: 'none',
                  borderRadius: '8px',
                  fontSize: '1rem',
                  fontWeight: '600',
                  cursor: 'pointer',
                  transition: 'all 0.2s'
                }}
                onMouseEnter={(e) => (e.currentTarget.style.backgroundColor = '#5568d3')}
                onMouseLeave={(e) => (e.currentTarget.style.backgroundColor = '#667eea')}
                onClick={() => alert('결제 페이지로 이동합니다.')}
              >
                패키지 구매하기
              </button>
            </div>

            <div style={{
              flex: 1,
              minWidth: '280px',
              border: '2px solid #52c41a',
              borderRadius: '12px',
              padding: '1.5rem',
              backgroundColor: '#f6ffed'
            }}>
              <h3 style={{ fontSize: '1.3rem', fontWeight: '600', margin: '0 0 0.5rem 0', color: '#52c41a' }}>
                🎓 전체 자유 구독권
              </h3>
              <p style={{ fontSize: '0.95rem', color: '#666', margin: '0 0 1rem 0' }}>
                모든 직무 + 모든 에피소드
              </p>
              <div style={{ fontSize: '2rem', fontWeight: '700', color: '#1a1a1a', margin: '0 0 1rem 0' }}>
                ₩21,900
              </div>
              <ul style={{ fontSize: '0.9rem', color: '#555', margin: '0 0 1rem 0', paddingLeft: '1.2rem' }}>
                <li>전체 직무 무제한 이용</li>
                <li>신규 콘텐츠 무료 이용</li>
                <li>프리미엄 과제 제공</li>
                <li>1:1 멘토링 1회 제공</li>
              </ul>
              <button
                style={{
                  width: '100%',
                  padding: '0.9rem',
                  backgroundColor: '#52c41a',
                  color: '#fff',
                  border: 'none',
                  borderRadius: '8px',
                  fontSize: '1rem',
                  fontWeight: '600',
                  cursor: 'pointer',
                  transition: 'all 0.2s'
                }}
                onMouseEnter={(e) => (e.currentTarget.style.backgroundColor = '#389e0d')}
                onMouseLeave={(e) => (e.currentTarget.style.backgroundColor = '#52c41a')}
                onClick={() => alert('결제 페이지로 이동합니다.')}
              >
                구독권 구매하기
              </button>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}

export default EpisodesPage;
