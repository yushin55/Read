import React, { useState, useEffect } from 'react';

const ReadmePage = ({ onStart }) => {
  const [isMobile, setIsMobile] = useState(false);
  const [showFormModal, setShowFormModal] = useState(false);

  // Check if mobile device
  useEffect(() => {
    const checkMobile = () => {
      setIsMobile(window.innerWidth < 768);
    };
    
    checkMobile();
    window.addEventListener('resize', checkMobile);
    return () => window.removeEventListener('resize', checkMobile);
  }, []);

  // Add animation keyframes to global styles
  React.useEffect(() => {
    const styleElement = document.createElement('style');
    styleElement.innerHTML = `
      @keyframes pulse {
        0%, 100% {
          transform: scale(1);
        }
        50% {
          transform: scale(1.05);
        }
      }
      @keyframes float {
        0%, 100% {
          transform: translateY(0);
        }
        50% {
          transform: translateY(-10px);
        }
      }
    `;
    document.head.appendChild(styleElement);
    return () => {
      document.head.removeChild(styleElement);
    };
  }, []);

  const reasons = [
    {
      problem: '이론만 배우고 실무는 몰라요',
      solution: '실제 업무 과제로 실전 감각을 익혀요'
    },
    {
      problem: '취업 후 현실과 괴리감이 커요',
      solution: '생생한 직장 생활을 미리 체험해요'
    },
    {
      problem: '멘토를 찾기가 너무 어려워요',
      solution: '전문가의 피드백을 바로 받아요'
    },
    {
      problem: '실무가 막막하고 두려워요',
      solution: '웹툰으로 재미있게 시작해요'
    }
  ];

  const styles = getStyles(isMobile);

  return (
    <div style={styles.container}>
      {/* Google Form Modal */}
      {showFormModal && (
        <div style={styles.modalOverlay} onClick={() => setShowFormModal(false)}>
          <div style={styles.modalContent} onClick={(e) => e.stopPropagation()}>
            <button 
              style={styles.closeButton}
              onClick={() => setShowFormModal(false)}
            >
              ✕
            </button>
            <iframe 
              src="https://docs.google.com/forms/d/e/1FAIpQLSfJLx7bEHRG9Ry4QlDbgIgebfDeWBXIoKN25msP-1p_ahA9Aw/viewform?usp=header"
              width="100%"
              height="100%"
              frameBorder="0"
              marginHeight="0"
              marginWidth="0"
              style={styles.iframe}
            >
              로딩중...
            </iframe>
          </div>
        </div>
      )}

      {/* Hero Banner Section - MapleStory M Style */}
      <section style={styles.heroBannerSection}>
        <div style={styles.bannerContainer}>
          {/* Left side - Character/Illustration */}
          <div style={styles.bannerLeft}>
            <div style={styles.bannerImagesWrapper}>
              <img 
                src="/webtoon/111.png" 
                alt="" 
                style={styles.bannerImage1}
                onLoad={(e) => {
                  console.log('111.png 로드 성공:', e.target.src);
                }}
              />
              <img 
                src="/webtoon/222.png" 
                alt="" 
                style={styles.bannerImage2}
                onLoad={(e) => {
                  console.log('222.png 로드 성공:', e.target.src);
                }}
              />
              <img 
                src="/webtoon/333.png" 
                alt="" 
                style={styles.bannerImage3}
                onLoad={(e) => {
                  console.log('333.png 로드 성공:', e.target.src);
                }}
              />
            </div>
          </div>

          {/* Right side - Content */}
          <div style={styles.bannerRight}>
            <div style={styles.bannerBadge}>
             
              <span>온라인 실무 체험 플랫폼</span>
            </div>
            
            <h1 style={styles.bannerTitle}>
              이론과 실무의 괴리감을
              <br />
              웹툰으로 해결합니다
            </h1>
            
            <p style={styles.bannerSubtitle}>
              막연한 기대로만 100개 이상의 강의를 듣고,
              <br />
              현실은 전혀 다르다는 걸 깨닫지 마세요.
              <br />
              <strong>실제 직무를 웹툰과 과제로 체험하세요.</strong>
            </p>
            
            <button 
              style={styles.bannerCtaButton}
              onMouseEnter={(e) => {
                e.target.style.transform = 'translateY(-3px)';
                e.target.style.boxShadow = '0 15px 50px rgba(0, 0, 0, 0.4)';
              }}
              onMouseLeave={(e) => {
                e.target.style.transform = 'translateY(0)';
                e.target.style.boxShadow = '0 10px 40px rgba(0, 0, 0, 0.3)';
              }}
              onClick={() => setShowFormModal(true)}
            >
              <span>지금 신청하기</span>
              <span>→</span>
            </button>
          </div>
        </div>
      </section>

      {/* Problem & Solution Section */}
      <section style={styles.problemSection}>
        <div style={styles.sectionHeader}>
          <span style={styles.sectionLabel}>이런 고민 하고 계신가요?</span>
          <h2 style={styles.sectionTitle}>
            수업은 열심히 들었는데
            <br />
            실제로는 어떻게 일하는지 모르겠어요
          </h2>
        </div>

        <div style={styles.reasonsGrid}>
          {reasons.map((reason, index) => (
            <div key={index} style={styles.reasonCard}>
              <div style={styles.problemBadge}> 고민</div>
              <div style={styles.problemText}>{reason.problem}</div>
              <div style={styles.arrow}>↓</div>
              <div style={styles.solutionBadge}>해결</div>
              <div style={styles.solutionText}>{reason.solution}</div>
            </div>
          ))}
        </div>
      </section>

      {/* Features Section */}
      <section style={styles.featuresSection}>
        <div style={styles.sectionHeader}>
          <span style={styles.sectionLabel}>우리의 차별점</span>
          <h2 style={styles.sectionTitle}>
            단순한 강의가 아닌
            <br />
            <span style={styles.highlight}>진짜 실무를 체험</span>합니다
          </h2>
        </div>

        {/* Preview Images Section - Below title */}
        <div style={styles.featurePreviewSection}>
          <div style={styles.previewContainer}>
            <div style={styles.previewCard}>
              <div style={styles.previewImagePlaceholder}>
                <div style={styles.webtoonPreview}>
                  <div style={styles.chatMessage}>
                    <div style={styles.characterLeft}>👨‍💼</div>
                    <div style={styles.chatBubble1}>
                      <p style={styles.chatText}>
                        "이번주는 모바일 앱 출시에 맞춰 광고를 집행해야 해요!"
                      </p>
                    </div>
                  </div>
                  
                  <div style={styles.chatMessage}>
                    <div style={styles.chatBubble2}>
                      <p style={styles.chatText}>
                        "네, 타겟 설정과 예산 배분을 먼저 확인해볼게요!"
                      </p>
                    </div>
                    <div style={styles.characterRight}>👩‍💼</div>
                  </div>
                </div>
                <div style={styles.previewLabel}>① 웹툰으로 상황 제시</div>
              </div>
            </div>

            <div style={styles.arrowBetween}>→</div>

            <div style={styles.previewCard}>
              <div style={styles.previewImagePlaceholder}>
                <div style={styles.taskPreview}>
                  <div style={styles.taskHeader}>
                    <span style={styles.taskIcon}>📋</span>
                    <span style={styles.taskTitle}>실무 과제</span>
                  </div>
                  <div style={styles.taskOptions}>
                    {['ROI 최적화 전략', 'CTR 개선 방안', 'A/B 테스트 설계', 'CPA 목표 설정'].map((option, i) => (
                      <div key={i} style={styles.taskOption}>
                        <span style={styles.optionNumber}>{i + 1}</span>
                        <span style={styles.optionText}>{option}</span>
                      </div>
                    ))}
                  </div>
                </div>
                <div style={styles.previewLabel}>② 실제 업무 과제 수행</div>
              </div>
            </div>

            <div style={styles.arrowBetween}>→</div>

            <div style={styles.previewCard}>
              <div style={styles.previewImagePlaceholder}>
                <div style={styles.feedbackPreview}>
                  <div style={styles.feedbackHeader}>
                    <span style={styles.feedbackIcon}>✍️</span>
                    <span style={styles.feedbackTitle}>전문가 피드백</span>
                  </div>
                  <div style={styles.feedbackContent}>
                    <p style={styles.feedbackText}>
                      "좋은 접근이에요!<br/>
                      여기에 더해 고객<br/>
                      세그먼트별로..."
                    </p>
                    <div style={styles.tipBadge}>💡 실무 꿀팁</div>
                  </div>
                </div>
                <div style={styles.previewLabel}>③ 맞춤 피드백 제공</div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* CTA Section */}
      <section style={styles.ctaSection}>
        <div style={styles.ctaBox}>
          <h2 style={styles.ctaTitle}>
            당신의 실무를 체험할 시간입니다.
            <br />
            지금 바로 신청하세요
          </h2>
          <p style={styles.ctaDescription}>
            현직자의 생생한 스토리 · 실전 과제 체험 · 전문가 피드백
          </p>
          <button 
            style={styles.ctaButton}
            onMouseEnter={(e) => {
              e.target.style.background = styles.ctaButtonHover.background;
              e.target.style.transform = styles.ctaButtonHover.transform;
            }}
            onMouseLeave={(e) => {
              e.target.style.background = styles.ctaButton.background;
              e.target.style.transform = 'translateY(0)';
            }}
            onClick={() => setShowFormModal(true)}
          >
            <span style={styles.ctaButtonText}>원하는 직무 신청하기</span>
            <span style={styles.ctaButtonArrow}>→</span>
          </button>
         
        </div>
      </section>
    </div>
  );
};

const getStyles = (isMobile) => ({
  container: {
    width: '100%',
    minHeight: '100vh',
    background: 'linear-gradient(180deg, #f0f9ff 0%, #e0f2fe 50%, #ffffff 100%)',
    fontFamily: '-apple-system, BlinkMacSystemFont, "Segoe UI", Roboto, sans-serif',
  },

  // Hero Banner Section (MapleStory M Style)
  heroBannerSection: {
    padding: isMobile ? '20px 20px' : '40px 20px',
    background: 'linear-gradient(135deg, #60a5fa 0%, #3b82f6 50%, #2563eb 100%)',
    position: 'relative',
    overflow: 'hidden',
  },

  bannerContainer: {
    maxWidth: '1400px',
    margin: '0 auto',
    display: 'flex',
    flexDirection: isMobile ? 'column' : 'row',
    alignItems: 'center',
    gap: isMobile ? '20px' : '60px',
    minHeight: isMobile ? 'auto' : '500px',
    padding: isMobile ? '20px 0' : '0 40px',
  },

  bannerLeft: {
    flex: isMobile ? '1' : '0 0 45%',
    display: 'flex',
    alignItems: 'center',
    justifyContent: 'flex-start',
    position: 'relative',
    zIndex: 2,
    width: isMobile ? '100%' : 'auto',
    paddingLeft: isMobile ? '0' : '0px',
  },

  bannerImagesWrapper: {
    position: 'relative',
    width: '550px',
    height: '450px',
    marginLeft: isMobile ? 'auto' : '-50px',
    marginRight: isMobile ? 'auto' : '0',
  },

  bannerImage1: {
    position: 'absolute',
    width: '240px',
    height: 'auto',
    top: '40px',
    left: '0px',
    zIndex: 1,
    filter: 'drop-shadow(0 15px 30px rgba(0, 0, 0, 0.3))',
    animation: 'float 3s ease-in-out infinite',
  },

  bannerImage2: {
    position: 'absolute',
    width: '240px',
    height: 'auto',
    top: '190px',
    left: '130px',
    zIndex: 3,
    filter: 'drop-shadow(0 20px 40px rgba(0, 0, 0, 0.4))',
    animation: 'float 3s ease-in-out infinite 0.5s',
  },

  bannerImage3: {
    position: 'absolute',
    width: '240px',
    height: 'auto',
    top: '120px',
    left: '270px',
    zIndex: 2,
    filter: 'drop-shadow(0 15px 30px rgba(0, 0, 0, 0.3))',
    animation: 'float 3s ease-in-out infinite 1s',
  },

  bannerRight: {
    flex: '1',
    color: 'white',
    zIndex: 2,
    textAlign: isMobile ? 'center' : 'left',
    width: isMobile ? '100%' : 'auto',
  },

  bannerBadge: {
    display: 'inline-flex',
    alignItems: 'center',
    gap: '8px',
    background: 'rgba(255, 255, 255, 0.25)',
    backdropFilter: 'blur(10px)',
    color: 'white',
    padding: '10px 24px',
    borderRadius: '50px',
    fontSize: isMobile ? '12px' : '14px',
    fontWeight: '600',
    marginBottom: '24px',
    border: '2px solid rgba(255, 255, 255, 0.3)',
  },

  bannerTitle: {
    fontSize: isMobile ? '32px' : '56px',
    fontWeight: '800',
    lineHeight: '1.2',
    color: 'white',
    marginBottom: '24px',
    letterSpacing: '-1px',
    textShadow: '0 4px 20px rgba(0, 0, 0, 0.3)',
  },

  bannerSubtitle: {
    fontSize: isMobile ? '16px' : '20px',
    lineHeight: '1.8',
    color: 'rgba(255, 255, 255, 0.95)',
    marginBottom: '40px',
    fontWeight: '400',
    textShadow: '0 2px 10px rgba(0, 0, 0, 0.2)',
  },

  bannerCtaButton: {
    display: 'inline-flex',
    alignItems: 'center',
    gap: '12px',
    background: 'white',
    color: '#3b82f6',
    padding: isMobile ? '16px 32px' : '18px 48px',
    border: 'none',
    borderRadius: '50px',
    fontSize: isMobile ? '16px' : '18px',
    fontWeight: '700',
    cursor: 'pointer',
    boxShadow: '0 10px 40px rgba(0, 0, 0, 0.3)',
    transition: 'all 0.3s ease',
  },

  // Stats Section
  statsSection: {
    padding: '60px 20px',
    maxWidth: '1200px',
    margin: '0 auto',
  },

  statsContainer: {
    display: 'grid',
    gridTemplateColumns: 'repeat(auto-fit, minmax(240px, 1fr))',
    gap: '24px',
  },

  statCard: {
    background: 'white',
    padding: '32px 24px',
    borderRadius: '20px',
    textAlign: 'center',
    boxShadow: '0 8px 30px rgba(59, 130, 246, 0.15)',
    border: '2px solid #e0f2fe',
    transition: 'all 0.3s ease',
  },

  statNumber: {
    fontSize: '36px',
    fontWeight: '800',
    color: '#3b82f6',
    marginBottom: '8px',
  },

  statLabel: {
    fontSize: '14px',
    color: '#64748b',
    fontWeight: '600',
  },

  // Preview Section
  previewContainer: {
    display: 'flex',
    alignItems: 'center',
    justifyContent: 'center',
    gap: '20px',
    margin: '50px 0 40px',
    flexWrap: 'wrap',
    maxWidth: '1200px',
    marginLeft: 'auto',
    marginRight: 'auto',
  },

  previewCard: {
    flex: '1',
    minWidth: '280px',
    maxWidth: '350px',
  },

  previewImagePlaceholder: {
    background: 'white',
    borderRadius: '20px',
    padding: '24px',
    boxShadow: '0 12px 40px rgba(59, 130, 246, 0.2)',
    border: '3px solid #93c5fd',
    minHeight: '320px',
    display: 'flex',
    flexDirection: 'column',
    justifyContent: 'space-between',
    transition: 'all 0.3s ease',
    cursor: 'pointer',
  },

  previewLabel: {
    textAlign: 'center',
    marginTop: '20px',
    fontSize: '16px',
    fontWeight: '800',
    color: '#1e40af',
    background: 'linear-gradient(135deg, #dbeafe 0%, #bfdbfe 100%)',
    padding: '10px 20px',
    borderRadius: '30px',
    border: '2px solid #93c5fd',
    boxShadow: '0 4px 12px rgba(59, 130, 246, 0.2)',
  },

  arrowBetween: {
    fontSize: '32px',
    color: '#3b82f6',
    fontWeight: '700',
    margin: '0 -10px',
  },

  // Webtoon Preview
  webtoonPreview: {
    background: 'linear-gradient(135deg, #dbeafe 0%, #bfdbfe 100%)',
    borderRadius: '16px',
    padding: '24px',
    minHeight: '260px',
    position: 'relative',
    border: '2px solid #93c5fd',
  },

  chatMessage: {
    display: 'flex',
    alignItems: 'flex-end',
    gap: '12px',
    marginBottom: '16px',
  },

  chatBubble1: {
    background: 'white',
    borderRadius: '20px 20px 20px 4px',
    padding: '16px 20px',
    maxWidth: '75%',
    boxShadow: '0 4px 12px rgba(0,0,0,0.1)',
    border: '2px solid #e0f2fe',
  },

  chatBubble2: {
    background: '#3b82f6',
    borderRadius: '20px 20px 4px 20px',
    padding: '16px 20px',
    maxWidth: '75%',
    boxShadow: '0 4px 12px rgba(59, 130, 246, 0.3)',
    marginLeft: 'auto',
  },

  chatText: {
    fontSize: '14px',
    lineHeight: '1.6',
    color: '#1e293b',
    margin: 0,
    fontWeight: '600',
  },

  characterLeft: {
    fontSize: '40px',
    flexShrink: 0,
  },

  characterRight: {
    fontSize: '40px',
    flexShrink: 0,
  },

  speechBubble: {
    background: 'white',
    borderRadius: '16px',
    padding: '18px',
    position: 'relative',
    marginBottom: '20px',
    boxShadow: '0 4px 12px rgba(0,0,0,0.12)',
    border: '2px solid #e0f2fe',
  },

  speechText: {
    fontSize: '15px',
    lineHeight: '1.7',
    color: '#1e293b',
    margin: 0,
    fontWeight: '600',
  },

  characterContainer: {
    display: 'flex',
    justifyContent: 'space-around',
    alignItems: 'flex-end',
    marginTop: '24px',
    paddingTop: '16px',
  },

  character: {
    fontSize: '70px',
    filter: 'drop-shadow(0 6px 12px rgba(0,0,0,0.15))',
    animation: 'float 3s ease-in-out infinite',
  },

  character2: {
    fontSize: '60px',
    filter: 'drop-shadow(0 6px 12px rgba(0,0,0,0.15))',
    animation: 'float 3s ease-in-out infinite 1.5s',
  },

  // Task Preview
  taskPreview: {
    background: 'linear-gradient(135deg, #eff6ff 0%, #dbeafe 100%)',
    borderRadius: '16px',
    padding: '24px',
    minHeight: '260px',
    border: '2px solid #93c5fd',
  },

  taskHeader: {
    display: 'flex',
    alignItems: 'center',
    gap: '10px',
    marginBottom: '20px',
    paddingBottom: '16px',
    borderBottom: '3px solid #93c5fd',
  },

  taskIcon: {
    fontSize: '26px',
  },

  taskTitle: {
    fontSize: '17px',
    fontWeight: '800',
    color: '#1e40af',
  },

  taskOptions: {
    display: 'flex',
    flexDirection: 'column',
    gap: '10px',
  },

  taskOption: {
    display: 'flex',
    alignItems: 'center',
    gap: '12px',
    background: 'white',
    padding: '14px 16px',
    borderRadius: '12px',
    border: '2px solid #bfdbfe',
    transition: 'all 0.2s ease',
    cursor: 'pointer',
    boxShadow: '0 2px 6px rgba(59, 130, 246, 0.1)',
  },

  optionNumber: {
    width: '28px',
    height: '28px',
    borderRadius: '50%',
    background: 'linear-gradient(135deg, #3b82f6 0%, #2563eb 100%)',
    color: 'white',
    display: 'flex',
    alignItems: 'center',
    justifyContent: 'center',
    fontSize: '13px',
    fontWeight: '800',
    flexShrink: 0,
    boxShadow: '0 2px 6px rgba(59, 130, 246, 0.3)',
  },

  optionText: {
    fontSize: '14px',
    color: '#1e293b',
    fontWeight: '600',
  },

  // Feedback Preview
  feedbackPreview: {
    background: 'linear-gradient(135deg, #fffbeb 0%, #fef3c7 100%)',
    borderRadius: '16px',
    padding: '24px',
    minHeight: '260px',
    border: '2px solid #fbbf24',
  },

  feedbackHeader: {
    display: 'flex',
    alignItems: 'center',
    gap: '10px',
    marginBottom: '20px',
    paddingBottom: '16px',
    borderBottom: '3px solid #fbbf24',
  },

  feedbackIcon: {
    fontSize: '26px',
  },

  feedbackTitle: {
    fontSize: '17px',
    fontWeight: '800',
    color: '#92400e',
  },

  feedbackContent: {
    background: 'white',
    borderRadius: '16px',
    padding: '20px',
    boxShadow: '0 4px 12px rgba(251, 191, 36, 0.2)',
    border: '2px solid #fde68a',
  },

  feedbackText: {
    fontSize: '15px',
    lineHeight: '1.7',
    color: '#1e293b',
    margin: '0 0 16px 0',
    fontWeight: '600',
  },

  tipBadge: {
    display: 'inline-flex',
    alignItems: 'center',
    gap: '6px',
    background: 'linear-gradient(135deg, #fef3c7 0%, #fde68a 100%)',
    color: '#92400e',
    padding: '8px 16px',
    borderRadius: '20px',
    fontSize: '13px',
    fontWeight: '800',
    border: '2px solid #fbbf24',
    boxShadow: '0 2px 6px rgba(251, 191, 36, 0.3)',
  },

  // Stats (using existing styles from line 490-520)


  // Problem Section
  problemSection: {
    padding: '100px 20px',
    background: 'white',
  },

  sectionHeader: {
    textAlign: 'center',
    marginBottom: '60px',
  },

  sectionLabel: {
    display: 'inline-block',
    color: '#3b82f6',
    fontSize: '15px',
    fontWeight: '700',
    textTransform: 'uppercase',
    letterSpacing: '1.5px',
    marginBottom: '16px',
    background: '#dbeafe',
    padding: '8px 20px',
    borderRadius: '20px',
  },

  sectionTitle: {
    fontSize: '44px',
    fontWeight: '800',
    lineHeight: '1.3',
    color: '#0f172a',
    marginTop: '16px',
  },

  reasonsGrid: {
    display: 'grid',
    gridTemplateColumns: 'repeat(2, 1fr)',
    gap: '32px',
    maxWidth: '900px',
    margin: '0 auto',
  },

  reasonCard: {
    background: 'linear-gradient(135deg, #f8fafc 0%, #f1f5f9 100%)',
    padding: '32px',
    borderRadius: '20px',
    textAlign: 'center',
    border: '2px solid #e2e8f0',
    transition: 'all 0.3s ease',
  },

  problemBadge: {
    display: 'inline-block',
    background: '#fee2e2',
    color: '#991b1b',
    padding: '6px 16px',
    borderRadius: '20px',
    fontSize: '13px',
    fontWeight: '600',
    marginBottom: '12px',
  },

  problemText: {
    fontSize: '17px',
    fontWeight: '600',
    color: '#64748b',
    marginBottom: '20px',
    lineHeight: '1.5',
  },

  arrow: {
    fontSize: '24px',
    color: '#3b82f6',
    marginBottom: '20px',
  },

  solutionBadge: {
    display: 'inline-block',
    background: '#dbeafe',
    color: '#1e40af',
    padding: '6px 16px',
    borderRadius: '20px',
    fontSize: '13px',
    fontWeight: '600',
    marginBottom: '12px',
  },

  solutionText: {
    fontSize: '17px',
    fontWeight: '700',
    color: '#1e293b',
    lineHeight: '1.5',
  },

  // Features Section
  featuresSection: {
    padding: '100px 20px',
    background: 'linear-gradient(180deg, #ffffff 0%, #f0f9ff 100%)',
  },

  featurePreviewSection: {
    marginTop: '80px',
    paddingTop: '60px',
    borderTop: '2px dashed #bfdbfe',
  },

  featuresGrid: {
    display: 'grid',
    gridTemplateColumns: 'repeat(auto-fit, minmax(280px, 1fr))',
    gap: '32px',
    maxWidth: '1200px',
    margin: '0 auto',
  },

  featureCard: {
    background: 'white',
    padding: '40px',
    borderRadius: '24px',
    boxShadow: '0 4px 20px rgba(0, 0, 0, 0.06)',
    transition: 'all 0.3s ease',
    border: '2px solid transparent',
  },

  featureCardHover: {
    transform: 'translateY(-8px)',
    boxShadow: '0 20px 60px rgba(59, 130, 246, 0.15)',
    border: '2px solid #93c5fd',
  },

  featureIcon: {
    fontSize: '48px',
    marginBottom: '24px',
  },

  featureTitle: {
    fontSize: '22px',
    fontWeight: '700',
    color: '#0f172a',
    marginBottom: '16px',
  },

  featureDescription: {
    fontSize: '16px',
    lineHeight: '1.7',
    color: '#64748b',
    marginBottom: '20px',
  },

  featureDetail: {
    display: 'flex',
    alignItems: 'center',
    gap: '8px',
    fontSize: '14px',
    color: '#3b82f6',
    fontWeight: '600',
    padding: '12px',
    background: '#eff6ff',
    borderRadius: '12px',
  },

  detailIcon: {
    fontSize: '16px',
  },

  // How It Works Section
  howItWorksSection: {
    padding: '100px 20px',
    background: 'white',
  },

  stepsContainer: {
    display: 'flex',
    alignItems: 'center',
    justifyContent: 'center',
    gap: '24px',
    maxWidth: '1400px',
    margin: '0 auto',
    flexWrap: 'wrap',
  },

  stepCard: {
    flex: '1',
    minWidth: '220px',
    background: 'linear-gradient(135deg, #f0f9ff 0%, #e0f2fe 100%)',
    padding: '32px 24px',
    borderRadius: '20px',
    textAlign: 'center',
    border: '2px solid #bfdbfe',
    position: 'relative',
  },

  stepNumber: {
    position: 'absolute',
    top: '16px',
    left: '16px',
    background: '#3b82f6',
    color: 'white',
    width: '32px',
    height: '32px',
    borderRadius: '50%',
    display: 'flex',
    alignItems: 'center',
    justifyContent: 'center',
    fontSize: '14px',
    fontWeight: '700',
  },

  stepIcon: {
    fontSize: '40px',
    marginBottom: '16px',
  },

  stepTitle: {
    fontSize: '18px',
    fontWeight: '700',
    color: '#0f172a',
    marginBottom: '12px',
  },

  stepDescription: {
    fontSize: '14px',
    lineHeight: '1.6',
    color: '#64748b',
  },

  stepArrow: {
    fontSize: '32px',
    color: '#3b82f6',
    fontWeight: '700',
  },

  // CTA Section
  ctaSection: {
    padding: '100px 20px',
    background: 'linear-gradient(135deg, #1e40af 0%, #3b82f6 100%)',
  },

  ctaBox: {
    maxWidth: '800px',
    margin: '0 auto',
    textAlign: 'center',
  },

  ctaTitle: {
    fontSize: '42px',
    fontWeight: '800',
    lineHeight: '1.3',
    color: 'white',
    marginBottom: '20px',
  },

  ctaDescription: {
    fontSize: '18px',
    color: '#bfdbfe',
    marginBottom: '40px',
    lineHeight: '1.6',
  },

  // Modal Styles
  modalOverlay: {
    position: 'fixed',
    top: 0,
    left: 0,
    right: 0,
    bottom: 0,
    backgroundColor: 'rgba(0, 0, 0, 0.7)',
    display: 'flex',
    justifyContent: 'center',
    alignItems: 'center',
    zIndex: 9999,
    padding: '20px',
  },

  modalContent: {
    position: 'relative',
    width: '100%',
    maxWidth: '800px',
    height: '90vh',
    backgroundColor: 'white',
    borderRadius: '20px',
    boxShadow: '0 20px 60px rgba(0, 0, 0, 0.3)',
    overflow: 'hidden',
  },

  closeButton: {
    position: 'absolute',
    top: '15px',
    right: '15px',
    width: '40px',
    height: '40px',
    border: 'none',
    borderRadius: '50%',
    background: 'rgba(0, 0, 0, 0.6)',
    color: 'white',
    fontSize: '24px',
    cursor: 'pointer',
    display: 'flex',
    alignItems: 'center',
    justifyContent: 'center',
    zIndex: 10000,
    transition: 'all 0.3s ease',
    '&:hover': {
      background: 'rgba(0, 0, 0, 0.8)',
      transform: 'scale(1.1)',
    }
  },

  iframe: {
    border: 'none',
    borderRadius: '20px',
  },
});

export default ReadmePage;
