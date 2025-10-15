import React from 'react';
import styles from '../styles/styles';
import jobData from '../data/jobData';

function WebtoonDetailPage({ jobId, setView }) {
  const job = jobData.find((j) => j.id === jobId);

  if (!job) {
    return (
      <div style={{ padding: '4rem 2rem', textAlign: 'center' }}>
        <h2>해당 직무 정보를 찾을 수 없습니다.</h2>
        <button
          style={{
            ...styles.startButton,
            marginTop: '1.5rem',
            background: '#fff',
            color: '#667eea',
            border: '2px solid #667eea'
          }}
          onClick={() => setView({ page: 'episodes', jobId: 1, jobTitle: '그로스 마케터 김민수' })}
        >
          에피소드 목록으로 돌아가기
        </button>
      </div>
    );
  }

  return (
    <div style={{ ...styles.container, padding: '4rem 2rem' }}>
      <div style={styles.detailContainer}>
        <h1>{job.title}</h1>
        <div style={{ margin: '2rem 0', lineHeight: 1.8 }}>
          <p><strong>등장인물:</strong> 김미리 사원, 박성장 팀장</p>
          <p><strong>학습 목표:</strong> 광고 성과 데이터를 분석하고, 결과 보고 메시지를 작성하는 과정을 배웁니다.</p>
        </div>
        <button style={styles.startButton} onClick={() => setView({ page: 'experience', id: jobId })}>
          체험 시작하기
        </button>
      </div>
    </div>
  );
}

export default WebtoonDetailPage;
