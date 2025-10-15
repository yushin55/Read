import React from 'react';
import styles from '../../styles/styles';

const taskFeedback = {
  task1: {
    title: '마케팅 지표 분석 및 정리',
    correctAnswer: 'DAU, 전환율, CAC 데이터를 정확히 분석',
    feedback: {
      correct: '완벽합니다! 주요 마케팅 지표를 정확하게 파악하셨네요. DAU(일일 활성 사용자), 전환율, CAC(고객 획득 비용)는 마케팅 전략 수립의 핵심 지표입니다.',
      incorrect: '아쉽게도 일부 지표가 정확하지 않습니다. DAU는 일일 활성 사용자 수, 전환율은 방문자 중 구매/가입한 비율, CAC는 고객 한 명을 획득하는데 드는 비용입니다. 각 지표의 의미를 다시 확인해보세요.'
    },
    tips: [
      '💡 DAU(Daily Active Users)는 서비스의 건강도를 보여주는 핵심 지표입니다',
      '💡 전환율 = (전환 수 / 방문자 수) × 100으로 계산합니다',
      '💡 CAC(Customer Acquisition Cost) = 마케팅 비용 / 신규 고객 수',
      '💡 ROI를 계산할 때는 CAC 대비 LTV(고객 생애 가치)를 함께 고려해야 합니다',
      '💡 지표는 %와 절대값을 함께 보는 것이 중요합니다'
    ]
  },
  task2: {
    title: 'A/B 테스트 설계 및 결과 분석',
    correctAnswer: '가설 설정, 실험 설계, 결과 분석을 명확히 수행',
    feedback: {
      correct: '훌륭합니다! 명확한 가설을 설정하고 실험을 설계하셨습니다. 전환율 향상과 같은 KPI 변화를 정확히 분석하셨네요.',
      incorrect: '가설과 실험 설계가 조금 부족합니다. 좋은 A/B 테스트는 1) 가설 설정 2) 변수 정의 3) 목표 지표 설정 4) 테스트 기간 설정 5) 결과 분석 순으로 진행됩니다.'
    },
    tips: [
      '💡 가설은 "만약 ~라면, ~할 것이다" 형태로 명확히 작성하세요',
      '💡 실험군과 대조군은 유일한 차이만 있어야 합니다',
      '💡 통계적 유의성을 확보하기 위한 최소 샘플 수를 계산하세요',
      '💡 결과 해석 시 외부 요인을 고려하세요',
      '💡 A/B 테스트는 반복적으로 개선하는 것이 핵심입니다'
    ]
  },
  task3: {
    title: '효과적인 광고 채널 선택',
    correctAnswer: '타겟에 맞는 최적의 광고 채널 조합',
    feedback: {
      correct: '정확한 판단입니다! 타겟 고객의 특성과 예산을 고려한 효과적인 채널 믹스를 선택하셨습니다. 각 채널의 강점을 활용한 통합 마케팅 전략이 중요합니다.',
      incorrect: '채널 선택을 다시 고민해보세요. 타겟의 연령대, 관심사, 미디어 사용 패턴을 고려해야 합니다. 예: 20대는 인스타그램, 30-40대는 페이스북, 전문직은 링크드인이 효과적입니다.'
    },
    tips: [
      '💡 검색광고는 구매 의도가 명확한 고객에게 효과적입니다',
      '💡 SNS 광고는 브랜드 인지도와 커뮤니티 형성에 유리합니다',
      '💡 유튜브는 스토리텔링과 제품 시연에 최적화되어 있습니다',
      '💡 각 채널의 CPA(Cost Per Action)를 측정하여 효율을 비교하세요',
      '💡 단일 채널보다 멀티 채널 전략이 더 효과적입니다',
      '💡 A/B 테스트로 각 채널의 성과를 지속적으로 최적화하세요'
    ]
  },
  task4: {
    title: '최종 마케팅 보고서 작성',
    correctAnswer: '분석 결과를 바탕으로 실행 가능한 마케팅 전략 제안',
    feedback: {
      correct: '완벽한 보고서입니다! 데이터 분석 → 인사이트 도출 → 실행 전략 → 예상 성과까지 논리적으로 구성하셨습니다. 경영진에게 설득력 있는 보고서입니다.',
      incorrect: '보고서 구조를 다시 검토해보세요. 좋은 보고서는 1) 현황 분석 2) 문제점 파악 3) 해결 방안 제시 4) 예상 성과 및 일정 순으로 구성됩니다.'
    },
    tips: [
      '💡 보고서는 Executive Summary부터 시작하세요 (1페이지 요약)',
      '💡 핵심 지표는 시각화하여 한눈에 파악할 수 있게 하세요',
      '💡 문제점과 해결방안은 1:1로 매칭하여 제시하세요',
      '💡 모든 제안은 데이터와 근거를 함께 제시하세요',
      '💡 실행 일정과 담당자를 명확히 명시하세요',
      '💡 예상 ROI와 리스크 요인도 함께 제시하세요'
    ]
  }
};

function ResultReport({ taskResults, episodeId = 1, setView }) {
  const correctCount = Object.values(taskResults).filter(r => r.correct).length;
  const totalTasks = Object.keys(taskResults).length;
  const scorePercentage = Math.round((correctCount / totalTasks) * 100);

  const getScoreGrade = (percentage) => {
    if (percentage >= 90) return { grade: 'S', description: '실무형 전문가', color: '#52c41a' };
    if (percentage >= 75) return { grade: 'A', description: '준전문가', color: '#1890ff' };
    if (percentage >= 60) return { grade: 'B', description: '성장 중인 실무자', color: '#faad14' };
    return { grade: 'C', description: '기초 다지는 단계', color: '#f5222d' };
  };

  const scoreInfo = getScoreGrade(scorePercentage);

  const episodeTitle = episodeId === 1 ? '신입 마케터의 첫 데이터 분석'
    : episodeId === 2 ? '마케팅 캠페인 실전 투입'
    : episodeId === 3 ? 'A/B 테스트로 성과 2배 달성'
    : episodeId === 4 ? '팀 리더로 성장하는 법'
    : '';

  return (
    <div style={{ backgroundColor: '#f9fafb', minHeight: '100vh', paddingBottom: '4rem' }}>
      <div style={{ ...styles.container, paddingTop: '3rem' }}>
        <div style={styles.reportHeader}>
          <h1 style={{ margin: '0 0 1rem 0', fontSize: '2.2rem', fontWeight: '700' }}>
            {episodeId}화 결과 리포트
          </h1>
          <p style={{ margin: 0, fontSize: '1.1rem', opacity: 0.9 }}>{episodeTitle}</p>
          <div style={styles.scoreCircle}>
            <div style={{ ...styles.scoreGrade, color: scoreInfo.color }}>{scoreInfo.grade}</div>
            <div style={{ color: '#667eea', fontWeight: '700', fontSize: '1.2rem' }}>{scorePercentage}점</div>
          </div>
          <div style={styles.statsRow}>
            <div style={styles.statBox}>
              <div style={{ fontSize: '1.5rem', fontWeight: '700' }}>{correctCount} / {totalTasks}</div>
              <div>완료된 과제</div>
            </div>
            <div style={styles.statBox}>
              <div style={{ fontSize: '1.5rem', fontWeight: '700' }}>{scoreInfo.description}</div>
              <div>직무 숙련도</div>
            </div>
          </div>
        </div>

        <div style={styles.reportContainer}>
          {Object.keys(taskResults).map((taskKey, index) => {
            const result = taskResults[taskKey];
            const feedback = taskFeedback[taskKey];
            if (!feedback) return null;

            const isCorrect = result.correct;

            return (
              <div key={taskKey} style={styles.taskReviewCard}>
                <div style={styles.taskHeader}>
                  <div style={{ display: 'flex', alignItems: 'center' }}>
                    <div style={styles.taskNumber}>{index + 1}</div>
                    <h2 style={styles.taskTitle}>{feedback.title}</h2>
                  </div>
                  <div style={{
                    ...styles.statusBadge,
                    ...(isCorrect ? styles.correctBadge : styles.incorrectBadge)
                  }}>
                    {isCorrect ? '✅ 성공' : '❌ 재도전'}
                  </div>
                </div>

                <div style={styles.answerSection}>
                  <span style={styles.answerLabel}>나의 제출 내용</span>
                  <p style={styles.answerContent}>
                    {result.userAnswer ? result.userAnswer : '제출 내용이 없습니다'}
                  </p>
                </div>

                <div style={styles.answerSection}>
                  <span style={styles.answerLabel}>모범 답안</span>
                  <p style={styles.answerContent}>{feedback.correctAnswer}</p>
                </div>

                <div style={styles.feedbackSection}>
                  <div style={styles.feedbackTitle}>🧐 피드백</div>
                  <p style={styles.feedbackText}>
                    {isCorrect ? feedback.feedback.correct : feedback.feedback.incorrect}
                  </p>
                </div>

                <div style={styles.tipsSection}>
                  <div style={styles.tipsTitle}>📌 다음 도전을 위한 꿀팁</div>
                  <ul style={styles.tipsList}>
                    {feedback.tips.map((tip, tipIndex) => (
                      <li key={tipIndex} style={styles.tipItem}>
                        <span style={styles.tipBullet}>•</span>
                        {tip}
                      </li>
                    ))}
                  </ul>
                </div>
              </div>
            );
          })}

          <div style={styles.summaryCard}>
            <h3 style={styles.summaryTitle}>다음 도전을 위한 제안</h3>
            <p style={styles.summaryText}>
              {scorePercentage >= 85 && '이미 실무 감각이 뛰어나네요! 프리미엄 콘텐츠와 심화 과제를 통해 전문성을 한 단계 끌어올려 보세요.'}
              {scorePercentage >= 70 && scorePercentage < 85 && '탄탄한 기반이 마련되어 있습니다. 조금 더 다양한 캠페인 사례를 경험하며 실전 감각을 키워보세요.'}
              {scorePercentage >= 50 && scorePercentage < 70 && '기초는 잘 다져지고 있습니다. 핵심 지표와 전략 수립에 조금 더 집중해보세요.'}
              {scorePercentage < 50 && '걱정하지 마세요! 반복 학습을 통해 빠르게 성장할 수 있습니다. 각 과제를 다시 복습하며 실력을 쌓아보세요.'}
            </p>
          </div>

          <div style={styles.actionButtons}>
            <button
              style={styles.primaryButton}
              onClick={() => setView({ page: 'home' })}
              onMouseEnter={(e) => {
                e.currentTarget.style.transform = 'translateY(-2px)';
              }}
              onMouseLeave={(e) => {
                e.currentTarget.style.transform = 'translateY(0)';
              }}
            >
              홈으로 돌아가기
            </button>
            <button
              style={styles.secondaryButton}
              onClick={() => setView({ page: 'experience', id: 1, episodeId })}
              onMouseEnter={(e) => {
                e.currentTarget.style.transform = 'translateY(-2px)';
              }}
              onMouseLeave={(e) => {
                e.currentTarget.style.transform = 'translateY(0)';
              }}
            >
              에피소드 다시보기
            </button>
          </div>
        </div>
      </div>
    </div>
  );
}

export default ResultReport;
