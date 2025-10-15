import React, { useState, Fragment } from 'react';
import { Analytics } from '@vercel/analytics/react';
import EpisodesPage from './pages/EpisodesPage';
import HomePage from './pages/HomePage';
import ReadmePage from './pages/ReadmePage';
import styles from './styles/styles';
import {
  priorityTaskStyles,
  emailTaskStyles,
  storytellingTaskStyles,
  hoverStates
} from './styles/taskStyles';
import {
  webtoonCutsEpisode1,
  webtoonCutsEpisode2,
  webtoonCutsEpisode3,
  webtoonCutsEpisode4
} from './data/webtoonCuts';
function PriorityTask({ task, onComplete }) {
  const [selectedOption, setSelectedOption] = useState(null);
  const [hoveredOption, setHoveredOption] = useState(null);
  const [showExplanation, setShowExplanation] = useState(false);
  const [result, setResult] = useState({ submitted: false, isCorrect: false });

  const handleSubmit = () => {
    if (!selectedOption) {
      alert('목표 조합을 하나 선택해주세요!');
      return;
    }

    const selected = task.options.find((option) => option.id === selectedOption);
    const isCorrect = Boolean(selected?.isCorrect);

    setResult({ submitted: true, isCorrect });
    onComplete(isCorrect, selected?.text ?? '');
  };

  return (
    <div style={priorityTaskStyles.container}>
      <h4 style={priorityTaskStyles.title}>🔥 {task.title}</h4>
      <p style={priorityTaskStyles.description}>{task.description}</p>

      <div style={{ marginBottom: '1rem' }}>
        <button
          type="button"
          style={priorityTaskStyles.hintButton}
          onClick={() => setShowExplanation((prev) => !prev)}
        >
          {showExplanation ? '힌트 닫기' : '힌트 보기'}
        </button>
      </div>

      {showExplanation && (
        <div style={priorityTaskStyles.hintBox}>
          <div style={priorityTaskStyles.hintRow}>
            <h5 style={priorityTaskStyles.hintTitle}>균형 잡힌 KPI 설정 가이드</h5>
            <p style={priorityTaskStyles.hintText}>{task.explanation}</p>
          </div>
        </div>
      )}

      <div style={priorityTaskStyles.optionWrapper}>
        {task.options.map((option) => {
          const isSelected = selectedOption === option.id;
          const isHovered = hoveredOption === option.id;

          return (
            <div
              key={option.id}
              role="button"
              tabIndex={0}
              onClick={() => setSelectedOption(option.id)}
              onKeyDown={(event) => {
                if (event.key === 'Enter') {
                  setSelectedOption(option.id);
                }
              }}
              onMouseEnter={() => setHoveredOption(option.id)}
              onMouseLeave={() => setHoveredOption(null)}
              style={{
                ...priorityTaskStyles.optionBase,
                ...(isSelected
                  ? priorityTaskStyles.optionSelected
                  : priorityTaskStyles.optionUnselected),
                ...(isHovered && !isSelected ? hoverStates.optionHover : {})
              }}
            >
              <div style={priorityTaskStyles.optionContent}>
                <div style={priorityTaskStyles.optionRadio(isSelected)}>
                  <div style={priorityTaskStyles.optionRadioInner} />
                </div>
                <div style={priorityTaskStyles.optionText}>{option.text}</div>
              </div>
            </div>
          );
        })}
      </div>

      <button
        type="button"
        style={priorityTaskStyles.submitButton}
        onClick={handleSubmit}
      >
        우선순위 결정하기
      </button>

      {result.submitted && (
        <div style={priorityTaskStyles.resultBox(result.isCorrect)}>
          {result.isCorrect
            ? '정확한 우선순위 설정이에요! 👏'
            : '조금 더 균형 잡힌 목표를 고민해볼까요?'}
        </div>
      )}
    </div>
  );
}

function EmailTask({ task, onComplete }) {
  const [emailData, setEmailData] = useState({ ...task.emailTemplate });
  const [showHint, setShowHint] = useState(false);
  const [showSample, setShowSample] = useState(false);
  const [result, setResult] = useState({ submitted: false, isCorrect: false });

  const handleChange = (field) => (event) => {
    setEmailData((prev) => ({ ...prev, [field]: event.target.value }));
  };

  const buildSampleBody = () => {
    const channelLines = task.sampleData.channels
      .map((channel) => `- ${channel.name}: ${channel.budget} (${channel.ratio})`)
      .join('\n');

    return (
      `안녕하세요, 광고 파트너님.\n\n` +
      `3월 통합 캠페인 관련하여 아래 내용을 기준으로 집행안을 요청드립니다.\n\n` +
      `1. 총 예산 및 목표\n` +
      `- 총 예산: ${task.sampleData.totalBudget}\n` +
      `- 목표 ROAS: ${task.sampleData.targetROAS}\n\n` +
      `2. 채널별 예산 배분\n${channelLines}\n\n` +
      `3. 소재 기획 방향\n- ${task.sampleData.creative}\n\n` +
      `4. 캠페인 일정\n- ${task.sampleData.timeline}\n\n` +
      `추가로 필요한 정보가 있다면 알려주세요. 감사합니다.`
    );
  };

  const handleInsertSample = () => {
    setEmailData((prev) => ({ ...prev, body: buildSampleBody() }));
  };

  const handleSubmit = () => {
    if (!emailData.subject.trim() || !emailData.body.trim()) {
      alert('제목과 본문을 모두 작성해주세요!');
      return;
    }

    const requiredKeywords = ['예산', 'ROAS', '채널', '소재', '일정'];
    const missingKeywords = requiredKeywords.filter((keyword) => !emailData.body.includes(keyword));

    if (missingKeywords.length > 0) {
      alert(`본문에 다음 키워드를 포함해주세요: ${missingKeywords.join(', ')}`);
      return;
    }

    if (emailData.body.length < 120) {
      alert('본문은 최소 120자 이상 작성해주세요.');
      return;
    }

    const isCorrect = missingKeywords.length === 0;
    setResult({ submitted: true, isCorrect });
    onComplete(isCorrect, `${emailData.subject} | ${emailData.body.slice(0, 60)}...`);
  };

  return (
    <div style={emailTaskStyles.container}>
      <h4 style={emailTaskStyles.title}>✉️ {task.title}</h4>
      <p style={emailTaskStyles.description}>{task.description}</p>

      <div style={emailTaskStyles.requirementBox}>
        <strong style={emailTaskStyles.requirementLabel}>필수 포함 항목</strong>
        <ul style={emailTaskStyles.requirementList}>
          {task.requiredElements.map((item, index) => (
            <li key={index}>{item}</li>
          ))}
        </ul>
      </div>

      <div style={emailTaskStyles.toolsRow}>
        <button
          type="button"
          style={emailTaskStyles.hintButton}
          onClick={() => setShowHint((prev) => !prev)}
        >
          {showHint ? '요구사항 숨기기' : '요구사항 힌트'}
        </button>
        <button
          type="button"
          style={emailTaskStyles.sampleButton}
          onClick={() => setShowSample((prev) => !prev)}
        >
          {showSample ? '샘플 숨기기' : '샘플 데이터 보기'}
        </button>
        <button
          type="button"
          style={emailTaskStyles.insertButton}
          onClick={handleInsertSample}
        >
          샘플 본문 삽입
        </button>
      </div>

      {showHint && (
        <div style={emailTaskStyles.hintBox}>
          <h5 style={emailTaskStyles.hintTitle}>작성 팁</h5>
          <ul style={emailTaskStyles.hintList}>
            <li>항목별로 번호를 붙여 가독성을 높여보세요.</li>
            <li>예산과 목표는 구체적인 수치로 작성하면 좋습니다.</li>
            <li>소재 방향과 일정은 대행사가 바로 실행할 수 있도록 명확히 적어주세요.</li>
          </ul>
        </div>
      )}

      {showSample && (
        <div style={emailTaskStyles.sampleDataBox}>
          <strong>📊 샘플 데이터</strong>
          <ul>
            <li>총 예산: {task.sampleData.totalBudget}</li>
            <li>목표 ROAS: {task.sampleData.targetROAS}</li>
            <li>
              채널별 예산
              <ul style={{ marginLeft: '1rem' }}>
                {task.sampleData.channels.map((channel, index) => (
                  <li key={index}>
                    {channel.name}: {channel.budget} ({channel.ratio})
                  </li>
                ))}
              </ul>
            </li>
            <li>소재 방향: {task.sampleData.creative}</li>
            <li>캠페인 일정: {task.sampleData.timeline}</li>
          </ul>
        </div>
      )}

      <div style={emailTaskStyles.inputWrapper}>
        <label style={emailTaskStyles.inputLabel}>받는 사람</label>
        <input
          type="text"
          value={emailData.to}
          readOnly
          style={{ ...emailTaskStyles.input, ...emailTaskStyles.readOnlyInput }}
        />
      </div>

      <div style={emailTaskStyles.inputWrapper}>
        <label style={emailTaskStyles.inputLabel}>제목</label>
        <input
          type="text"
          value={emailData.subject}
          onChange={handleChange('subject')}
          placeholder="메일 제목을 작성하세요"
          style={emailTaskStyles.input}
        />
      </div>

      <div style={emailTaskStyles.inputWrapper}>
        <label style={emailTaskStyles.inputLabel}>본문</label>
        <textarea
          value={emailData.body}
          onChange={handleChange('body')}
          placeholder="예산, 목표, 일정, 소재 방향을 모두 포함하여 작성하세요"
          style={{ ...emailTaskStyles.input, ...emailTaskStyles.textarea }}
        />
        <div style={emailTaskStyles.counter}>{emailData.body.length}자 작성됨</div>
      </div>

      <button
        type="button"
        style={emailTaskStyles.submitButton}
        onClick={handleSubmit}
      >
        메일 완료하기
      </button>

      {result.submitted && (
        <div
          style={{
            marginTop: '1.5rem',
            padding: '1rem',
            borderRadius: '8px',
            border: `2px solid ${result.isCorrect ? '#28a745' : '#ff7875'}`,
            backgroundColor: result.isCorrect ? 'rgba(82, 196, 26, 0.1)' : 'rgba(255, 120, 117, 0.1)',
            color: result.isCorrect ? '#276749' : '#c53030',
            fontWeight: 600,
            lineHeight: 1.6
          }}
        >
          {result.isCorrect
            ? '완벽한 요청 메일입니다! 🙌'
            : '필수 요소가 모두 포함되었는지 다시 확인해보세요.'}
        </div>
      )}
    </div>
  );
}

function StorytellingTask({ task, onComplete }) {
  const [formData, setFormData] = useState({
    target: '',
    contentType: '',
    story: '',
    message: '',
    emotion: ''
  });
  const [showSample, setShowSample] = useState(false);

  const handleSubmit = () => {
    if (!formData.target || !formData.contentType || !formData.story || !formData.message || !formData.emotion) {
      alert('모든 항목을 입력해주세요!');
      return;
    }

    if (formData.story.length < 50) {
      alert('스토리 구성은 최소 50자 이상 작성해주세요!');
      return;
    }

    const isCorrect = formData.story.length >= 100 && formData.message.length >= 10;
    const userAnswer = `타겟: ${formData.target}, 형식: ${formData.contentType}`;
    onComplete(isCorrect, userAnswer);
  };

  const loadSample = (index) => {
    const sample = task.sampleAnswers[index];
    setFormData({
      target: sample.target,
      contentType: sample.contentType,
      story: sample.story,
      message: sample.message,
      emotion: sample.emotion
    });
  };

  return (
    <div style={storytellingTaskStyles.container}>
      <h4 style={storytellingTaskStyles.title}>📱 {task.title}</h4>
      <p style={storytellingTaskStyles.description}>{task.description}</p>

      <div style={storytellingTaskStyles.targetBox}>
        <strong style={storytellingTaskStyles.targetLabel}>🎯 타겟 그룹:</strong>
        <ul style={storytellingTaskStyles.targetList}>
          {task.targetGroups.map((group, index) => (
            <li key={index}>{group.name} - {group.interests}</li>
          ))}
        </ul>
      </div>

      <div style={storytellingTaskStyles.actionRow}>
        <button
          type="button"
          style={storytellingTaskStyles.sampleToggle}
          onClick={() => setShowSample((prev) => !prev)}
        >
          {showSample ? '샘플 숨기기' : '샘플 보기'}
        </button>
        <button
          type="button"
          style={storytellingTaskStyles.sampleLoad}
          onClick={() => loadSample(0)}
        >
          20대 여성 샘플
        </button>
        <button
          type="button"
          style={storytellingTaskStyles.sampleLoad}
          onClick={() => loadSample(1)}
        >
          30대 직장인 샘플
        </button>
      </div>

      {showSample && (
        <div style={storytellingTaskStyles.sampleBox}>
          {task.sampleAnswers.map((sample, index) => (
            <div
              key={index}
              style={{
                ...storytellingTaskStyles.sampleEntry,
                ...(index > 0 ? storytellingTaskStyles.sampleEntryDivider : {})
              }}
            >
              <strong>{sample.title}</strong>
              <p style={storytellingTaskStyles.sampleText}>{sample.story}</p>
            </div>
          ))}
        </div>
      )}

      <div style={storytellingTaskStyles.inputWrapper}>
        <label style={storytellingTaskStyles.inputLabel}>타겟 선택</label>
        <select
          value={formData.target}
          onChange={(event) => setFormData({ ...formData, target: event.target.value })}
          style={storytellingTaskStyles.select}
        >
          <option value="">타겟 그룹을 선택하세요</option>
          {task.targetGroups.map((group, index) => (
            <option key={index} value={group.name}>
              {group.name} ({group.persona})
            </option>
          ))}
        </select>
      </div>

      <div style={storytellingTaskStyles.inputWrapper}>
        <label style={storytellingTaskStyles.inputLabel}>콘텐츠 형식</label>
        <select
          value={formData.contentType}
          onChange={(event) => setFormData({ ...formData, contentType: event.target.value })}
          style={storytellingTaskStyles.select}
        >
          <option value="">콘텐츠 형식을 선택하세요</option>
          {task.contentTypes.map((type, index) => (
            <option key={index} value={type}>
              {type}
            </option>
          ))}
        </select>
      </div>

      <div style={storytellingTaskStyles.inputWrapper}>
        <label style={storytellingTaskStyles.inputLabel}>스토리 구성</label>
        <textarea
          value={formData.story}
          onChange={(event) => setFormData({ ...formData, story: event.target.value })}
          placeholder="콘텐츠에 담길 스토리를 작성해주세요"
          style={storytellingTaskStyles.textarea}
        />
      </div>

      <div style={storytellingTaskStyles.inputWrapper}>
        <label style={storytellingTaskStyles.inputLabel}>전달 메시지</label>
        <textarea
          value={formData.message}
          onChange={(event) => setFormData({ ...formData, message: event.target.value })}
          placeholder="고객에게 전달하고 싶은 메시지를 작성해주세요"
          style={storytellingTaskStyles.textarea}
        />
      </div>

      <div style={storytellingTaskStyles.inputWrapper}>
        <label style={storytellingTaskStyles.inputLabel}>감정 키워드</label>
        <textarea
          value={formData.emotion}
          onChange={(event) => setFormData({ ...formData, emotion: event.target.value })}
          placeholder="소비자에게 전달하고 싶은 감정 키워드를 작성해주세요"
          style={storytellingTaskStyles.textarea}
        />
      </div>

      <button
        type="button"
        style={storytellingTaskStyles.submitButton}
        onClick={handleSubmit}
      >
        과제 제출하기
      </button>
    </div>
  );
}

function KeywordTask({ task, onComplete }) {
  const [keywords, setKeywords] = useState({
    brand: '',
    product: '',
    purpose: '',
    longtail: '',
    exclude: ''
  });
  const [showSample, setShowSample] = useState(false);

  const countKeywords = (value) => value.split(',').filter((keyword) => keyword.trim()).length;

  const handleSubmit = () => {
    const brandCount = countKeywords(keywords.brand);
    const productCount = countKeywords(keywords.product);
    const purposeCount = countKeywords(keywords.purpose);
    const longtailCount = countKeywords(keywords.longtail);

    if (brandCount < 3 || productCount < 5 || purposeCount < 3 || longtailCount < 5) {
      alert('각 카테고리별 최소 키워드 개수를 확인해주세요!\n브랜드: 3개, 제품: 5개, 목적: 3개, 롱테일: 5개');
      return;
    }

    const totalCount = brandCount + productCount + purposeCount + longtailCount;
    const isCorrect = totalCount >= 20;
    const userAnswer = `총 ${totalCount}개 키워드`;

    onComplete(isCorrect, userAnswer);
  };

  const loadSample = () => {
    setKeywords({
      brand: task.sampleAnswer.brand,
      product: task.sampleAnswer.product,
      purpose: task.sampleAnswer.purpose,
      longtail: task.sampleAnswer.longtail,
      exclude: task.sampleAnswer.exclude
    });
  };

  const labelStyle = {
    display: 'block',
    marginBottom: '0.5rem',
    fontWeight: 600,
    color: '#333'
  };

  const textareaStyle = {
    width: '100%',
    minHeight: '60px',
    padding: '0.75rem',
    border: '2px solid #e0e0e0',
    borderRadius: '8px',
    fontSize: '0.95rem',
    resize: 'vertical'
  };

  return (
    <div
      style={{
        padding: '2rem',
        backgroundColor: '#fff',
        borderRadius: '12px',
        border: '2px solid #667eea'
      }}
    >
      <h4 style={{ marginBottom: '1rem', fontSize: '1.3rem', color: '#667eea' }}>
        🔍 {task.title}
      </h4>
      <p style={{ marginBottom: '1.5rem', color: '#666', lineHeight: '1.6' }}>
        {task.description}
      </p>

      <div
        style={{
          padding: '1rem',
          marginBottom: '1.5rem',
          backgroundColor: '#e8f5e9',
          border: '1px solid #4CAF50',
          borderRadius: '8px'
        }}
      >
        <strong style={{ color: '#2E7D32' }}>📌 키워드 카테고리:</strong>
        <ul style={{ margin: '0.5rem 0 0 1.5rem', color: '#2E7D32', fontSize: '0.9rem' }}>
          {task.keywordCategories.map((category, index) => (
            <li key={index}>
              <strong>{category.name}:</strong> {category.example}
            </li>
          ))}
        </ul>
      </div>

      <div
        style={{
          padding: '1rem',
          marginBottom: '1.5rem',
          backgroundColor: '#fff3cd',
          border: '1px solid #ffc107',
          borderRadius: '8px'
        }}
      >
        <strong style={{ color: '#856404' }}>💡 키워드 전략 팁:</strong>
        <ul style={{ margin: '0.5rem 0 0 1.5rem', color: '#856404', fontSize: '0.85rem' }}>
          {task.tips.map((tip, index) => (
            <li key={index}>{tip}</li>
          ))}
        </ul>
      </div>

      <div style={{ marginBottom: '1rem', display: 'flex', gap: '0.5rem', flexWrap: 'wrap' }}>
        <button
          type="button"
          onClick={() => setShowSample((prev) => !prev)}
          style={{
            padding: '0.5rem 1rem',
            backgroundColor: '#17a2b8',
            color: '#fff',
            border: 'none',
            borderRadius: '6px',
            cursor: 'pointer',
            fontSize: '0.9rem'
          }}
        >
          {showSample ? '샘플 숨기기' : '샘플 보기'}
        </button>
        <button
          type="button"
          onClick={loadSample}
          style={{
            padding: '0.5rem 1rem',
            backgroundColor: '#28a745',
            color: '#fff',
            border: 'none',
            borderRadius: '6px',
            cursor: 'pointer',
            fontSize: '0.9rem'
          }}
        >
          샘플 불러오기
        </button>
      </div>

      {showSample && (
        <div
          style={{
            padding: '1rem',
            marginBottom: '1.5rem',
            backgroundColor: '#f8f9fa',
            border: '1px solid #dee2e6',
            borderRadius: '8px',
            fontSize: '0.9rem'
          }}
        >
          <strong>샘플 키워드 예시:</strong>
          <p style={{ margin: '0.5rem 0', fontSize: '0.85rem' }}>
            <strong>브랜드:</strong> {task.sampleAnswer.brand}
          </p>
          <p style={{ margin: '0.5rem 0', fontSize: '0.85rem' }}>
            <strong>제품:</strong> {task.sampleAnswer.product}
          </p>
          <p style={{ margin: '0.5rem 0', fontSize: '0.85rem' }}>
            <strong>롱테일:</strong> {task.sampleAnswer.longtail}
          </p>
        </div>
      )}

      <div style={{ marginBottom: '1.5rem' }}>
        <label style={labelStyle}>
          브랜드 키워드{' '}
          <span style={{ color: '#999', fontSize: '0.85rem' }}>
            ({countKeywords(keywords.brand)}개 / 최소 3개)
          </span>
        </label>
        <textarea
          value={keywords.brand}
          onChange={(event) => setKeywords({ ...keywords, brand: event.target.value })}
          placeholder="쉼표(,)로 구분하여 입력하세요. 예: 패션몰, 스타일샵, 트렌디몰"
          style={textareaStyle}
        />
      </div>

      <div style={{ marginBottom: '1.5rem' }}>
        <label style={labelStyle}>
          제품 키워드{' '}
          <span style={{ color: '#999', fontSize: '0.85rem' }}>
            ({countKeywords(keywords.product)}개 / 최소 5개)
          </span>
        </label>
        <textarea
          value={keywords.product}
          onChange={(event) => setKeywords({ ...keywords, product: event.target.value })}
          placeholder="쉼표(,)로 구분하여 입력하세요. 예: 여성의류, 원피스, 청바지"
          style={textareaStyle}
        />
      </div>

      <div style={{ marginBottom: '1.5rem' }}>
        <label style={labelStyle}>
          목적 키워드{' '}
          <span style={{ color: '#999', fontSize: '0.85rem' }}>
            ({countKeywords(keywords.purpose)}개 / 최소 3개)
          </span>
        </label>
        <textarea
          value={keywords.purpose}
          onChange={(event) => setKeywords({ ...keywords, purpose: event.target.value })}
          placeholder="쉼표(,)로 구분하여 입력하세요. 예: 구매, 추천, 비교"
          style={textareaStyle}
        />
      </div>

      <div style={{ marginBottom: '1.5rem' }}>
        <label style={labelStyle}>
          롱테일 키워드{' '}
          <span style={{ color: '#999', fontSize: '0.85rem' }}>
            ({countKeywords(keywords.longtail)}개 / 최소 5개)
          </span>
        </label>
        <textarea
          value={keywords.longtail}
          onChange={(event) => setKeywords({ ...keywords, longtail: event.target.value })}
          placeholder="쉼표(,)로 구분하여 입력하세요. 예: 20대 여성 데일리룩, 출근룩 추천"
          style={{ ...textareaStyle, minHeight: '80px' }}
        />
      </div>

      <div style={{ marginBottom: '1.5rem' }}>
        <label style={labelStyle}>
          제외 키워드{' '}
          <span style={{ color: '#999', fontSize: '0.85rem' }}>(선택사항)</span>
        </label>
        <textarea
          value={keywords.exclude}
          onChange={(event) => setKeywords({ ...keywords, exclude: event.target.value })}
          placeholder="쉼표(,)로 구분하여 입력하세요. 예: 무료, 중고, 대여"
          style={textareaStyle}
        />
      </div>

      <button
        type="button"
        onClick={handleSubmit}
        style={{
          width: '100%',
          padding: '0.9rem',
          backgroundColor: '#667eea',
          color: '#fff',
          border: 'none',
          borderRadius: '8px',
          fontSize: '1rem',
          fontWeight: 'bold',
          cursor: 'pointer',
          transition: 'all 0.2s ease'
        }}
      >
        키워드 전략 제출
      </button>
    </div>
  );
}

// === 4화 전용 과제 컴포넌트들 ===

// 대시보드 구축 과제 (4화 - cut 24)
function DashboardBuildTask({ task, onComplete }) {
  const [answers, setAnswers] = useState({
    q1: [],
    q2: null,
    q3: null,
    q4: []
  });
  const [currentStep, setCurrentStep] = useState(1); // 1: 지표선택, 2: 매체분석, 3: 알림설정
  const [showGuide, setShowGuide] = useState(false);

  const handleQ1Submit = () => {
    if (answers.q1.length !== 3) {
      alert('핵심 지표 3개를 선택해주세요!');
      return;
    }

    const question = task.questions[0];
    const correctIds = question.options.filter(opt => opt.isCorrect).map(opt => opt.id);
    const isCorrect = answers.q1.length === correctIds.length && 
                      answers.q1.every(id => correctIds.includes(id));

    if (isCorrect) {
      alert('✅ 정답입니다! ' + question.explanation);
      setCurrentStep(2);
    } else {
      alert('❌ 다시 생각해보세요. CTR, CVR, ROAS가 핵심 지표입니다.');
    }
  };

  const handleQ2Submit = () => {
    if (answers.q2 === null) {
      alert('답을 선택해주세요!');
      return;
    }

    const question = task.questions[1];
    const isCorrect = question.options[answers.q2].isCorrect;

    if (isCorrect) {
      alert('✅ 정답입니다! ' + question.explanation);
      // 바로 Q3로
    } else {
      alert('❌ 카카오는 인지도 확산이 강점입니다. CTR을 우선 모니터링하세요.');
      return;
    }
  };

  const handleQ3Submit = () => {
    if (answers.q3 === null) {
      alert('답을 선택해주세요!');
      return;
    }

    const question = task.questions[2];
    const isCorrect = question.options[answers.q3].isCorrect;

    if (isCorrect) {
      alert('✅ 정답입니다! ' + question.explanation);
      setCurrentStep(3);
    } else {
      alert('❌ 메타는 전환 최적화가 강점입니다. CVR을 우선 모니터링하세요.');
    }
  };

  const handleQ4Submit = () => {
    if (answers.q4.length !== 2) {
      alert('알림 조건 2개를 선택해주세요!');
      return;
    }

    const question = task.questions[3];
    const correctIds = question.options.filter(opt => opt.isCorrect).map(opt => opt.id);
    const isCorrect = answers.q4.length === correctIds.length && 
                      answers.q4.every(id => correctIds.includes(id));

    if (isCorrect) {
      alert('✅ 모든 문제를 통과했습니다! 대시보드 구축 완료!');
      setTimeout(() => {
        onComplete(true, '대시보드 구축 완료');
      }, 1000);
    } else {
      alert('❌ 다시 생각해보세요. ROAS와 CVR의 급격한 하락이 가장 중요한 알림입니다.');
    }
  };

  const toggleQ1Option = (optionId) => {
    if (answers.q1.includes(optionId)) {
      setAnswers({ ...answers, q1: answers.q1.filter(id => id !== optionId) });
    } else {
      if (answers.q1.length < 3) {
        setAnswers({ ...answers, q1: [...answers.q1, optionId] });
      } else {
        alert('최대 3개까지만 선택할 수 있습니다!');
      }
    }
  };

  const toggleQ4Option = (optionId) => {
    if (answers.q4.includes(optionId)) {
      setAnswers({ ...answers, q4: answers.q4.filter(id => id !== optionId) });
    } else {
      if (answers.q4.length < 2) {
        setAnswers({ ...answers, q4: [...answers.q4, optionId] });
      } else {
        alert('최대 2개까지만 선택할 수 있습니다!');
      }
    }
  };

  return (
    <div style={{ padding: '2rem', backgroundColor: '#fff', borderRadius: '12px', border: '2px solid #667eea' }}>
      <h4 style={{ marginBottom: '1rem', fontSize: '1.3rem', color: '#667eea' }}>
        🎨 {task.title}
      </h4>
      <p style={{ marginBottom: '1.5rem', color: '#666', lineHeight: '1.6' }}>
        {task.description}
      </p>

      {/* 진행 단계 표시 */}
      <div style={{ marginBottom: '2rem', display: 'flex', gap: '1rem', justifyContent: 'center' }}>
        {[
          { step: 1, label: '핵심 지표 선택' },
          { step: 2, label: '매체별 분석' },
          { step: 3, label: '알림 설정' }
        ].map(({ step, label }) => (
          <div
            key={step}
            style={{
              padding: '0.5rem 1rem',
              backgroundColor: currentStep === step ? '#667eea' : currentStep > step ? '#a5b4fc' : '#e5e7eb',
              color: currentStep >= step ? '#fff' : '#9ca3af',
              borderRadius: '20px',
              fontSize: '0.85rem',
              fontWeight: '600'
            }}
          >
            {currentStep > step ? '✓' : step}. {label}
          </div>
        ))}
      </div>

      {/* 가이드 버튼 */}
      <div style={{ marginBottom: '1.5rem' }}>
        <button
          onClick={() => setShowGuide(!showGuide)}
          style={{
            padding: '0.5rem 1rem',
            backgroundColor: '#6c757d',
            color: '#fff',
            border: 'none',
            borderRadius: '6px',
            cursor: 'pointer',
            fontSize: '0.9rem'
          }}
        >
          {showGuide ? '💡 가이드 숨기기' : '💡 대시보드 설계 가이드 보기'}
        </button>
      </div>

      {/* 가이드 내용 */}
      {showGuide && (
        <div style={{ marginBottom: '2rem', padding: '1.5rem', backgroundColor: '#f0f4ff', borderRadius: '8px', border: '1px solid #667eea' }}>
          <h5 style={{ marginBottom: '1rem', color: '#667eea' }}>📋 샘플 대시보드 레이아웃</h5>
          {task.sampleDashboard.sections.map((section, idx) => (
            <div key={idx} style={{ marginBottom: '1rem', padding: '1rem', backgroundColor: '#fff', borderRadius: '6px' }}>
              <strong style={{ color: '#667eea' }}>{section.title}</strong>
              <p style={{ margin: '0.5rem 0 0 0', fontSize: '0.85rem', color: '#666' }}>
                {section.content || section.metrics?.join(', ')}
              </p>
              <p style={{ margin: '0.25rem 0 0 0', fontSize: '0.8rem', color: '#999' }}>
                💡 {section.description}
              </p>
            </div>
          ))}
        </div>
      )}

      {/* Step 1: 핵심 지표 선택 */}
      {currentStep === 1 && (
        <div style={{
          marginBottom: '2rem',
          padding: '1.5rem',
          backgroundColor: '#f8f9fa',
          borderRadius: '8px',
          border: '2px solid #667eea'
        }}>
          <h5 style={{ marginBottom: '1rem', color: '#667eea' }}>
            📊 Step 1: 핵심 지표 카드 구성
          </h5>
          <p style={{ marginBottom: '1rem', color: '#666' }}>
            대시보드 상단에 표시할 가장 중요한 지표 3개를 선택하세요.
          </p>

          <div style={{ marginBottom: '1.5rem' }}>
            <h6 style={{ marginBottom: '0.75rem', fontSize: '0.9rem' }}>📌 사용 가능한 지표들:</h6>
            <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fill, minmax(200px, 1fr))', gap: '0.75rem' }}>
              {task.metricsOptions.map((metric) => (
                <div
                  key={metric.id}
                  style={{
                    padding: '0.75rem',
                    border: '1px solid #e0e0e0',
                    borderRadius: '6px',
                    backgroundColor: '#fff'
                  }}
                >
                  <div style={{ fontWeight: '600', marginBottom: '0.25rem', fontSize: '0.85rem' }}>
                    {metric.name}
                  </div>
                  <div style={{ fontSize: '0.75rem', color: '#666' }}>{metric.description}</div>
                  <div style={{
                    marginTop: '0.5rem',
                    padding: '0.25rem 0.5rem',
                    display: 'inline-block',
                    backgroundColor: metric.importance === 'high' ? '#fef3c7' : metric.importance === 'medium' ? '#dbeafe' : '#f3f4f6',
                    color: metric.importance === 'high' ? '#92400e' : metric.importance === 'medium' ? '#1e40af' : '#6b7280',
                    borderRadius: '4px',
                    fontSize: '0.7rem',
                    fontWeight: '600'
                  }}>
                    {metric.importance === 'high' ? '높음' : metric.importance === 'medium' ? '중간' : '낮음'}
                  </div>
                </div>
              ))}
            </div>
          </div>

          <h6 style={{ marginBottom: '0.75rem', fontSize: '0.95rem', color: '#667eea' }}>
            ❓ {task.questions[0].question}
          </h6>

          {task.questions[0].options.map((option) => (
            <div
              key={option.id}
              onClick={() => toggleQ1Option(option.id)}
              style={{
                padding: '1rem',
                marginBottom: '0.5rem',
                border: `2px solid ${answers.q1.includes(option.id) ? '#667eea' : '#e0e0e0'}`,
                borderRadius: '8px',
                cursor: 'pointer',
                backgroundColor: answers.q1.includes(option.id) ? '#f0f4ff' : '#fff',
                display: 'flex',
                alignItems: 'center'
              }}
            >
              <div style={{
                width: '24px',
                height: '24px',
                border: `2px solid ${answers.q1.includes(option.id) ? '#667eea' : '#ccc'}`,
                borderRadius: '4px',
                marginRight: '0.75rem',
                display: 'flex',
                alignItems: 'center',
                justifyContent: 'center',
                backgroundColor: answers.q1.includes(option.id) ? '#667eea' : '#fff'
              }}>
                {answers.q1.includes(option.id) && <span style={{ color: '#fff', fontWeight: 'bold' }}>✓</span>}
              </div>
              <span>{option.text}</span>
            </div>
          ))}

          <button
            onClick={handleQ1Submit}
            disabled={answers.q1.length !== 3}
            style={{
              marginTop: '1rem',
              padding: '0.75rem 1.5rem',
              backgroundColor: answers.q1.length !== 3 ? '#ccc' : '#667eea',
              color: '#fff',
              border: 'none',
              borderRadius: '8px',
              cursor: answers.q1.length !== 3 ? 'not-allowed' : 'pointer',
              fontSize: '1rem',
              fontWeight: 'bold'
            }}
          >
            다음 단계로 ({answers.q1.length}/3)
          </button>
        </div>
      )}

      {/* Step 2: 매체별 분석 */}
      {currentStep === 2 && (
        <div>
          {/* 매체 특성 안내 */}
          <div style={{ marginBottom: '2rem', padding: '1.5rem', backgroundColor: '#f8f9fa', borderRadius: '8px' }}>
            <h5 style={{ marginBottom: '1rem', color: '#667eea' }}>
              📱 Step 2: 매체별 우선 지표 파악
            </h5>
            <p style={{ marginBottom: '1.5rem', color: '#666' }}>
              각 매체의 특성에 맞는 지표를 이해하고 대시보드에 반영하세요.
            </p>

            <div style={{ display: 'grid', gap: '1rem', marginBottom: '1.5rem' }}>
              {/* 카카오 */}
              <div style={{
                padding: '1rem',
                backgroundColor: '#fff9e6',
                borderRadius: '8px',
                border: '2px solid #FFC107'
              }}>
                <h6 style={{ color: '#F57F17', marginBottom: '0.5rem' }}>
                  📱 {task.mediaCharacteristics.kakao.name}
                </h6>
                <p style={{ fontSize: '0.85rem', marginBottom: '0.5rem' }}>
                  <strong>강점:</strong> {task.mediaCharacteristics.kakao.strength}
                </p>
                <p style={{ fontSize: '0.85rem', marginBottom: '0.25rem' }}>
                  <strong>주요 지표:</strong> {task.mediaCharacteristics.kakao.primaryMetrics.map(m => 
                    task.metricsOptions.find(opt => opt.id === m)?.name
                  ).join(', ')}
                </p>
                <p style={{ fontSize: '0.85rem' }}>
                  <strong>부가 지표:</strong> {task.mediaCharacteristics.kakao.secondaryMetrics.map(m => 
                    task.metricsOptions.find(opt => opt.id === m)?.name
                  ).join(', ')}
                </p>
              </div>

              {/* 메타 */}
              <div style={{
                padding: '1rem',
                backgroundColor: '#e8f5e9',
                borderRadius: '8px',
                border: '2px solid #4CAF50'
              }}>
                <h6 style={{ color: '#2E7D32', marginBottom: '0.5rem' }}>
                  📱 {task.mediaCharacteristics.meta.name}
                </h6>
                <p style={{ fontSize: '0.85rem', marginBottom: '0.5rem' }}>
                  <strong>강점:</strong> {task.mediaCharacteristics.meta.strength}
                </p>
                <p style={{ fontSize: '0.85rem', marginBottom: '0.25rem' }}>
                  <strong>주요 지표:</strong> {task.mediaCharacteristics.meta.primaryMetrics.map(m => 
                    task.metricsOptions.find(opt => opt.id === m)?.name
                  ).join(', ')}
                </p>
                <p style={{ fontSize: '0.85rem' }}>
                  <strong>부가 지표:</strong> {task.mediaCharacteristics.meta.secondaryMetrics.map(m => 
                    task.metricsOptions.find(opt => opt.id === m)?.name
                  ).join(', ')}
                </p>
              </div>

              {/* 네이버 */}
              <div style={{
                padding: '1rem',
                backgroundColor: '#e3f2fd',
                borderRadius: '8px',
                border: '2px solid #2196F3'
              }}>
                <h6 style={{ color: '#1565C0', marginBottom: '0.5rem' }}>
                  🔍 {task.mediaCharacteristics.naver.name}
                </h6>
                <p style={{ fontSize: '0.85rem', marginBottom: '0.5rem' }}>
                  <strong>강점:</strong> {task.mediaCharacteristics.naver.strength}
                </p>
                <p style={{ fontSize: '0.85rem', marginBottom: '0.25rem' }}>
                  <strong>주요 지표:</strong> {task.mediaCharacteristics.naver.primaryMetrics.map(m => 
                    task.metricsOptions.find(opt => opt.id === m)?.name
                  ).join(', ')}
                </p>
                <p style={{ fontSize: '0.85rem' }}>
                  <strong>부가 지표:</strong> {task.mediaCharacteristics.naver.secondaryMetrics.map(m => 
                    task.metricsOptions.find(opt => opt.id === m)?.name
                  ).join(', ')}
                </p>
              </div>
            </div>
          </div>

          {/* Q2: 카카오 */}
          <div style={{
            marginBottom: '1.5rem',
            padding: '1.5rem',
            backgroundColor: '#fff9e6',
            borderRadius: '8px',
            border: '2px solid #FFC107'
          }}>
            <h6 style={{ marginBottom: '1rem', color: '#F57F17' }}>
              ❓ {task.questions[1].question}
            </h6>

            {task.questions[1].options.map((option, index) => (
              <div
                key={option.id}
                onClick={() => setAnswers({ ...answers, q2: index })}
                style={{
                  padding: '1rem',
                  marginBottom: '0.5rem',
                  border: `2px solid ${answers.q2 === index ? '#FFC107' : '#e0e0e0'}`,
                  borderRadius: '8px',
                  cursor: 'pointer',
                  backgroundColor: answers.q2 === index ? '#fff9e6' : '#fff'
                }}
              >
                {option.text}
              </div>
            ))}

            <button
              onClick={handleQ2Submit}
              disabled={answers.q2 === null}
              style={{
                marginTop: '1rem',
                padding: '0.75rem 1.5rem',
                backgroundColor: answers.q2 === null ? '#ccc' : '#FFC107',
                color: '#fff',
                border: 'none',
                borderRadius: '8px',
                cursor: answers.q2 === null ? 'not-allowed' : 'pointer',
                fontSize: '1rem',
                fontWeight: 'bold'
              }}
            >
              제출하기
            </button>
          </div>

          {/* Q3: 메타 */}
          <div style={{
            marginBottom: '1rem',
            padding: '1.5rem',
            backgroundColor: '#e8f5e9',
            borderRadius: '8px',
            border: '2px solid #4CAF50'
          }}>
            <h6 style={{ marginBottom: '1rem', color: '#2E7D32' }}>
              ❓ {task.questions[2].question}
            </h6>

            {task.questions[2].options.map((option, index) => (
              <div
                key={option.id}
                onClick={() => setAnswers({ ...answers, q3: index })}
                style={{
                  padding: '1rem',
                  marginBottom: '0.5rem',
                  border: `2px solid ${answers.q3 === index ? '#4CAF50' : '#e0e0e0'}`,
                  borderRadius: '8px',
                  cursor: 'pointer',
                  backgroundColor: answers.q3 === index ? '#e8f5e9' : '#fff'
                }}
              >
                {option.text}
              </div>
            ))}

            <button
              onClick={handleQ3Submit}
              disabled={answers.q3 === null}
              style={{
                marginTop: '1rem',
                padding: '0.75rem 1.5rem',
                backgroundColor: answers.q3 === null ? '#ccc' : '#4CAF50',
                color: '#fff',
                border: 'none',
                borderRadius: '8px',
                cursor: answers.q3 === null ? 'not-allowed' : 'pointer',
                fontSize: '1rem',
                fontWeight: 'bold'
              }}
            >
              다음 단계로
            </button>
          </div>
        </div>
      )}

      {/* Step 3: 알림 설정 */}
      {currentStep === 3 && (
        <div style={{
          marginBottom: '1rem',
          padding: '1.5rem',
          backgroundColor: '#fff3cd',
          borderRadius: '8px',
          border: '2px solid #ffc107'
        }}>
          <h5 style={{ marginBottom: '1rem', color: '#856404' }}>
            🔔 Step 3: 알림 설정
          </h5>
          <p style={{ marginBottom: '1rem', color: '#666' }}>
            대시보드에서 중요한 변화가 발생했을 때 알림을 받을 조건을 설정하세요.
          </p>

          <h6 style={{ marginBottom: '0.75rem', fontSize: '0.95rem', color: '#856404' }}>
            ❓ {task.questions[3].question}
          </h6>

          {task.questions[3].options.map((option) => (
            <div
              key={option.id}
              onClick={() => toggleQ4Option(option.id)}
              style={{
                padding: '1rem',
                marginBottom: '0.5rem',
                border: `2px solid ${answers.q4.includes(option.id) ? '#ffc107' : '#e0e0e0'}`,
                borderRadius: '8px',
                cursor: 'pointer',
                backgroundColor: answers.q4.includes(option.id) ? '#fff9e6' : '#fff',
                display: 'flex',
                alignItems: 'center'
              }}
            >
              <div style={{
                width: '24px',
                height: '24px',
                border: `2px solid ${answers.q4.includes(option.id) ? '#ffc107' : '#ccc'}`,
                borderRadius: '4px',
                marginRight: '0.75rem',
                display: 'flex',
                alignItems: 'center',
                justifyContent: 'center',
                backgroundColor: answers.q4.includes(option.id) ? '#ffc107' : '#fff'
              }}>
                {answers.q4.includes(option.id) && <span style={{ color: '#fff', fontWeight: 'bold' }}>✓</span>}
              </div>
              <span>{option.text}</span>
            </div>
          ))}

          <button
            onClick={handleQ4Submit}
            disabled={answers.q4.length !== 2}
            style={{
              marginTop: '1rem',
              padding: '0.75rem 1.5rem',
              backgroundColor: answers.q4.length !== 2 ? '#ccc' : '#667eea',
              color: '#fff',
              border: 'none',
              borderRadius: '8px',
              cursor: answers.q4.length !== 2 ? 'not-allowed' : 'pointer',
              fontSize: '1rem',
              fontWeight: 'bold'
            }}
          >
            🎨 대시보드 구축 완료 ({answers.q4.length}/2)
          </button>
        </div>
      )}
    </div>
  );
}

// 대시보드 분석 과제 (4화 - cut 26)
function DashboardAnalysisTask({ task, onComplete }) {
  const [answers, setAnswers] = useState({
    q1: null,
    q2: null,
    q3: []
  });
  const [showData, setShowData] = useState(false);
  const [submitted, setSubmitted] = useState([false, false, false]);

  const handleQ1Submit = () => {
    if (answers.q1 === null) {
      alert('답을 선택해주세요!');
      return;
    }
    const question = task.questions[0];
    const isCorrect = question.options[answers.q1].isCorrect;
    
    if (isCorrect) {
      alert('✅ 정답입니다! ' + question.explanation);
      setSubmitted([true, submitted[1], submitted[2]]);
    } else {
      alert('❌ 오답입니다. 데이터를 다시 확인해보세요.');
    }
  };

  const handleQ2Submit = () => {
    if (answers.q2 === null) {
      alert('답을 선택해주세요!');
      return;
    }
    const question = task.questions[1];
    const isCorrect = question.options[answers.q2].isCorrect;
    
    if (isCorrect) {
      alert('✅ 정답입니다! ' + question.explanation);
      setSubmitted([submitted[0], true, submitted[2]]);
    } else {
      alert('❌ 오답입니다. 데이터를 다시 확인해보세요.');
    }
  };

  const handleQ3Submit = () => {
    if (answers.q3.length === 0) {
      alert('최소 1개 이상 선택해주세요!');
      return;
    }
    
    const question = task.questions[2];
    const correctIds = question.options.filter(opt => opt.isCorrect).map(opt => opt.id);
    const isCorrect = answers.q3.length === correctIds.length && 
                      answers.q3.every(id => correctIds.includes(id));
    
    if (isCorrect) {
      alert('✅ 정답입니다! ' + question.explanation);
      setSubmitted([submitted[0], submitted[1], true]);
      
      // 모든 문제 완료
      setTimeout(() => {
        onComplete(true, '대시보드 분석 완료');
      }, 1000);
    } else {
      alert('❌ 일부 선택이 정확하지 않습니다. 핵심 KPI 3가지를 다시 선택해보세요.');
    }
  };

  const toggleQ3Option = (optionId) => {
    if (answers.q3.includes(optionId)) {
      setAnswers({ ...answers, q3: answers.q3.filter(id => id !== optionId) });
    } else {
      setAnswers({ ...answers, q3: [...answers.q3, optionId] });
    }
  };

  return (
    <div style={{ padding: '2rem', backgroundColor: '#fff', borderRadius: '12px', border: '2px solid #667eea' }}>
      <h4 style={{ marginBottom: '1rem', fontSize: '1.3rem', color: '#667eea' }}>
        📊 {task.title}
      </h4>
      <p style={{ marginBottom: '1.5rem', color: '#666', lineHeight: '1.6' }}>
        {task.description}
      </p>

      {/* 데이터 보기 버튼 */}
      <div style={{ marginBottom: '1.5rem' }}>
        <button
          onClick={() => setShowData(!showData)}
          style={{
            padding: '0.75rem 1.5rem',
            backgroundColor: '#17a2b8',
            color: '#fff',
            border: 'none',
            borderRadius: '8px',
            cursor: 'pointer',
            fontSize: '1rem',
            fontWeight: 'bold'
          }}
        >
          {showData ? '📊 데이터 숨기기' : '📊 광고 성과 데이터 보기'}
        </button>
      </div>

      {/* 성과 데이터 표시 */}
      {showData && (
        <div style={{ marginBottom: '2rem' }}>
          {/* 카카오 비즈보드 */}
          <div style={{
            marginBottom: '1.5rem',
            padding: '1.5rem',
            backgroundColor: '#fff9e6',
            borderRadius: '8px',
            border: '2px solid #FFC107'
          }}>
            <h5 style={{ marginBottom: '1rem', color: '#F57F17' }}>📱 {task.dashboardData.kakao.name}</h5>
            
            <div style={{ marginBottom: '1rem' }}>
              <strong>캠페인 비교:</strong>
              <table style={{ width: '100%', marginTop: '0.5rem', fontSize: '0.9rem', borderCollapse: 'collapse' }}>
                <thead>
                  <tr style={{ backgroundColor: '#F57F17', color: '#fff' }}>
                    <th style={{ padding: '0.5rem', border: '1px solid #ddd' }}>캠페인</th>
                    <th style={{ padding: '0.5rem', border: '1px solid #ddd' }}>CTR</th>
                    <th style={{ padding: '0.5rem', border: '1px solid #ddd' }}>CVR</th>
                    <th style={{ padding: '0.5rem', border: '1px solid #ddd' }}>ROAS</th>
                    <th style={{ padding: '0.5rem', border: '1px solid #ddd' }}>클릭수</th>
                    <th style={{ padding: '0.5rem', border: '1px solid #ddd' }}>전환수</th>
                  </tr>
                </thead>
                <tbody>
                  {task.dashboardData.kakao.campaigns.map((campaign, idx) => (
                    <tr key={idx}>
                      <td style={{ padding: '0.5rem', border: '1px solid #ddd', fontWeight: 'bold' }}>{campaign.name}</td>
                      <td style={{ padding: '0.5rem', border: '1px solid #ddd', textAlign: 'center' }}>{campaign.ctr}%</td>
                      <td style={{ padding: '0.5rem', border: '1px solid #ddd', textAlign: 'center' }}>{campaign.cvr}%</td>
                      <td style={{ padding: '0.5rem', border: '1px solid #ddd', textAlign: 'center' }}>{campaign.roas}%</td>
                      <td style={{ padding: '0.5rem', border: '1px solid #ddd', textAlign: 'center' }}>{campaign.clicks.toLocaleString()}</td>
                      <td style={{ padding: '0.5rem', border: '1px solid #ddd', textAlign: 'center' }}>{campaign.conversions}</td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>

            <div>
              <strong>주간 추세:</strong>
              <table style={{ width: '100%', marginTop: '0.5rem', fontSize: '0.85rem', borderCollapse: 'collapse' }}>
                <thead>
                  <tr style={{ backgroundColor: '#F57F17', color: '#fff' }}>
                    <th style={{ padding: '0.4rem', border: '1px solid #ddd' }}>요일</th>
                    {task.dashboardData.kakao.weeklyTrend.map((day, idx) => (
                      <th key={idx} style={{ padding: '0.4rem', border: '1px solid #ddd' }}>{day.day}</th>
                    ))}
                  </tr>
                </thead>
                <tbody>
                  <tr>
                    <td style={{ padding: '0.4rem', border: '1px solid #ddd', fontWeight: 'bold' }}>CTR</td>
                    {task.dashboardData.kakao.weeklyTrend.map((day, idx) => (
                      <td key={idx} style={{ padding: '0.4rem', border: '1px solid #ddd', textAlign: 'center' }}>{day.ctr}%</td>
                    ))}
                  </tr>
                  <tr>
                    <td style={{ padding: '0.4rem', border: '1px solid #ddd', fontWeight: 'bold' }}>ROAS</td>
                    {task.dashboardData.kakao.weeklyTrend.map((day, idx) => (
                      <td key={idx} style={{ padding: '0.4rem', border: '1px solid #ddd', textAlign: 'center' }}>{day.roas}%</td>
                    ))}
                  </tr>
                </tbody>
              </table>
            </div>
          </div>

          {/* 메타 광고 */}
          <div style={{
            padding: '1.5rem',
            backgroundColor: '#e8f5e9',
            borderRadius: '8px',
            border: '2px solid #4CAF50'
          }}>
            <h5 style={{ marginBottom: '1rem', color: '#2E7D32' }}>📱 {task.dashboardData.meta.name}</h5>
            
            <div style={{ marginBottom: '1rem' }}>
              <strong>캠페인 비교:</strong>
              <table style={{ width: '100%', marginTop: '0.5rem', fontSize: '0.9rem', borderCollapse: 'collapse' }}>
                <thead>
                  <tr style={{ backgroundColor: '#2E7D32', color: '#fff' }}>
                    <th style={{ padding: '0.5rem', border: '1px solid #ddd' }}>캠페인</th>
                    <th style={{ padding: '0.5rem', border: '1px solid #ddd' }}>CTR</th>
                    <th style={{ padding: '0.5rem', border: '1px solid #ddd' }}>CVR</th>
                    <th style={{ padding: '0.5rem', border: '1px solid #ddd' }}>ROAS</th>
                    <th style={{ padding: '0.5rem', border: '1px solid #ddd' }}>클릭수</th>
                    <th style={{ padding: '0.5rem', border: '1px solid #ddd' }}>전환수</th>
                  </tr>
                </thead>
                <tbody>
                  {task.dashboardData.meta.campaigns.map((campaign, idx) => (
                    <tr key={idx}>
                      <td style={{ padding: '0.5rem', border: '1px solid #ddd', fontWeight: 'bold' }}>{campaign.name}</td>
                      <td style={{ padding: '0.5rem', border: '1px solid #ddd', textAlign: 'center' }}>{campaign.ctr}%</td>
                      <td style={{ padding: '0.5rem', border: '1px solid #ddd', textAlign: 'center' }}>{campaign.cvr}%</td>
                      <td style={{ padding: '0.5rem', border: '1px solid #ddd', textAlign: 'center' }}>{campaign.roas}%</td>
                      <td style={{ padding: '0.5rem', border: '1px solid #ddd', textAlign: 'center' }}>{campaign.clicks.toLocaleString()}</td>
                      <td style={{ padding: '0.5rem', border: '1px solid #ddd', textAlign: 'center' }}>{campaign.conversions}</td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>

            <div>
              <strong>주간 추세:</strong>
              <table style={{ width: '100%', marginTop: '0.5rem', fontSize: '0.85rem', borderCollapse: 'collapse' }}>
                <thead>
                  <tr style={{ backgroundColor: '#2E7D32', color: '#fff' }}>
                    <th style={{ padding: '0.4rem', border: '1px solid #ddd' }}>요일</th>
                    {task.dashboardData.meta.weeklyTrend.map((day, idx) => (
                      <th key={idx} style={{ padding: '0.4rem', border: '1px solid #ddd' }}>{day.day}</th>
                    ))}
                  </tr>
                </thead>
                <tbody>
                  <tr>
                    <td style={{ padding: '0.4rem', border: '1px solid #ddd', fontWeight: 'bold' }}>CVR</td>
                    {task.dashboardData.meta.weeklyTrend.map((day, idx) => (
                      <td key={idx} style={{ padding: '0.4rem', border: '1px solid #ddd', textAlign: 'center' }}>{day.cvr}%</td>
                    ))}
                  </tr>
                  <tr>
                    <td style={{ padding: '0.4rem', border: '1px solid #ddd', fontWeight: 'bold' }}>ROAS</td>
                    {task.dashboardData.meta.weeklyTrend.map((day, idx) => (
                      <td key={idx} style={{ padding: '0.4rem', border: '1px solid #ddd', textAlign: 'center' }}>{day.roas}%</td>
                    ))}
                  </tr>
                </tbody>
              </table>
            </div>
          </div>

          {/* 인사이트 */}
          <div style={{
            marginTop: '1rem',
            padding: '1rem',
            backgroundColor: '#e3f2fd',
            borderRadius: '8px',
            border: '1px solid #2196F3'
          }}>
            <strong style={{ color: '#1565C0' }}>💡 추세 인사이트:</strong>
            <p style={{ margin: '0.5rem 0 0 0', color: '#1565C0', fontSize: '0.9rem' }}>
              {task.trendAnalysis.insight}
            </p>
          </div>
        </div>
      )}

      {/* 질문 1 */}
      <div style={{
        marginBottom: '2rem',
        padding: '1.5rem',
        backgroundColor: '#fff9e6',
        borderRadius: '8px',
        border: '2px solid #FFC107'
      }}>
        <h5 style={{ marginBottom: '1rem', color: '#F57F17' }}>
          {submitted[0] ? '✅' : '❓'} 질문 1: 카카오 비즈보드 분석
        </h5>
        <p style={{ marginBottom: '1rem', fontWeight: '600' }}>{task.questions[0].question}</p>
        
        {task.questions[0].options.map((option, index) => (
          <div
            key={option.id}
            onClick={() => !submitted[0] && setAnswers({ ...answers, q1: index })}
            style={{
              padding: '1rem',
              marginBottom: '0.5rem',
              border: `2px solid ${answers.q1 === index ? '#FFC107' : '#e0e0e0'}`,
              borderRadius: '8px',
              cursor: submitted[0] ? 'not-allowed' : 'pointer',
              backgroundColor: answers.q1 === index ? '#fff9e6' : '#fff',
              opacity: submitted[0] ? 0.6 : 1
            }}
          >
            {option.text}
          </div>
        ))}
        
        {!submitted[0] && (
          <button
            onClick={handleQ1Submit}
            disabled={answers.q1 === null}
            style={{
              marginTop: '1rem',
              padding: '0.75rem 1.5rem',
              backgroundColor: answers.q1 === null ? '#ccc' : '#FFC107',
              color: '#fff',
              border: 'none',
              borderRadius: '8px',
              cursor: answers.q1 === null ? 'not-allowed' : 'pointer',
              fontSize: '1rem',
              fontWeight: 'bold'
            }}
          >
            제출하기
          </button>
        )}
      </div>

      {/* 질문 2 */}
      {submitted[0] && (
        <div style={{
          marginBottom: '2rem',
          padding: '1.5rem',
          backgroundColor: '#e8f5e9',
          borderRadius: '8px',
          border: '2px solid #4CAF50'
        }}>
          <h5 style={{ marginBottom: '1rem', color: '#2E7D32' }}>
            {submitted[1] ? '✅' : '❓'} 질문 2: 메타 광고 분석
          </h5>
          <p style={{ marginBottom: '1rem', fontWeight: '600' }}>{task.questions[1].question}</p>
          
          {task.questions[1].options.map((option, index) => (
            <div
              key={option.id}
              onClick={() => !submitted[1] && setAnswers({ ...answers, q2: index })}
              style={{
                padding: '1rem',
                marginBottom: '0.5rem',
                border: `2px solid ${answers.q2 === index ? '#4CAF50' : '#e0e0e0'}`,
                borderRadius: '8px',
                cursor: submitted[1] ? 'not-allowed' : 'pointer',
                backgroundColor: answers.q2 === index ? '#e8f5e9' : '#fff',
                opacity: submitted[1] ? 0.6 : 1
              }}
            >
              {option.text}
            </div>
          ))}
          
          {!submitted[1] && (
            <button
              onClick={handleQ2Submit}
              disabled={answers.q2 === null}
              style={{
                marginTop: '1rem',
                padding: '0.75rem 1.5rem',
                backgroundColor: answers.q2 === null ? '#ccc' : '#4CAF50',
                color: '#fff',
                border: 'none',
                borderRadius: '8px',
                cursor: answers.q2 === null ? 'not-allowed' : 'pointer',
                fontSize: '1rem',
                fontWeight: 'bold'
              }}
            >
              제출하기
            </button>
          )}
        </div>
      )}

      {/* 질문 3 */}
      {submitted[0] && submitted[1] && (
        <div style={{
          marginBottom: '1rem',
          padding: '1.5rem',
          backgroundColor: '#e3f2fd',
          borderRadius: '8px',
          border: '2px solid #2196F3'
        }}>
          <h5 style={{ marginBottom: '1rem', color: '#1565C0' }}>
            {submitted[2] ? '✅' : '❓'} 질문 3: 핵심 KPI 선택
          </h5>
          <p style={{ marginBottom: '1rem', fontWeight: '600' }}>
            {task.questions[2].question} <span style={{ color: '#999', fontSize: '0.9rem' }}>(3개 선택 필요)</span>
          </p>
          
          {task.questions[2].options.map((option) => (
            <div
              key={option.id}
              onClick={() => !submitted[2] && toggleQ3Option(option.id)}
              style={{
                padding: '1rem',
                marginBottom: '0.5rem',
                border: `2px solid ${answers.q3.includes(option.id) ? '#2196F3' : '#e0e0e0'}`,
                borderRadius: '8px',
                cursor: submitted[2] ? 'not-allowed' : 'pointer',
                backgroundColor: answers.q3.includes(option.id) ? '#e3f2fd' : '#fff',
                opacity: submitted[2] ? 0.6 : 1,
                display: 'flex',
                alignItems: 'center'
              }}
            >
              <div style={{
                width: '24px',
                height: '24px',
                border: `2px solid ${answers.q3.includes(option.id) ? '#2196F3' : '#ccc'}`,
                borderRadius: '4px',
                marginRight: '0.75rem',
                display: 'flex',
                alignItems: 'center',
                justifyContent: 'center',
                backgroundColor: answers.q3.includes(option.id) ? '#2196F3' : '#fff'
              }}>
                {answers.q3.includes(option.id) && <span style={{ color: '#fff', fontWeight: 'bold' }}>✓</span>}
              </div>
              <span>{option.text}</span>
            </div>
          ))}
          
          {!submitted[2] && (
            <button
              onClick={handleQ3Submit}
              disabled={answers.q3.length === 0}
              style={{
                marginTop: '1rem',
                padding: '0.75rem 1.5rem',
                backgroundColor: answers.q3.length === 0 ? '#ccc' : '#2196F3',
                color: '#fff',
                border: 'none',
                borderRadius: '8px',
                cursor: answers.q3.length === 0 ? 'not-allowed' : 'pointer',
                fontSize: '1rem',
                fontWeight: 'bold'
              }}
            >
              최종 제출하기 ({answers.q3.length}/3)
            </button>
          )}
        </div>
      )}
    </div>
  );
}

// 월간 보고서 작성 과제 (4화 - cut 27)
function MonthlyReportTask({ task, onComplete }) {
  const [reportData, setReportData] = useState({
    goal: '',
    kakaoStrength: '',
    kakaoPerformance: '',
    kakaoImprovement: '',
    metaStrength: '',
    metaPerformance: '',
    metaImprovement: '',
    naverStrength: '',
    naverPerformance: '',
    naverImprovement: '',
    insight: '',
    recommendation: ''
  });
  const [showData, setShowData] = useState(false);
  const [showSample, setShowSample] = useState(false);

  const handleSubmit = () => {
    // 필수 필드 체크
    const requiredFields = [
      'goal', 'kakaoStrength', 'metaStrength', 'insight', 'recommendation'
    ];
    
    const allFilled = requiredFields.every(field => reportData[field].trim().length > 0);
    
    if (!allFilled) {
      alert('필수 항목을 모두 입력해주세요!');
      return;
    }

    // 키워드 체크
    const hasKakaoKeyword = reportData.kakaoStrength.includes('클릭') || reportData.kakaoStrength.includes('CTR');
    const hasMetaKeyword = reportData.metaStrength.includes('전환') || reportData.metaStrength.includes('CVR');
    
    if (!hasKakaoKeyword || !hasMetaKeyword) {
      alert('카카오는 "클릭", 메타는 "전환" 키워드가 포함되어야 합니다!');
      return;
    }

    const isCorrect = reportData.insight.length >= 30 && reportData.recommendation.length >= 30;
    
    const userAnswer = `카카오: ${reportData.kakaoStrength}, 메타: ${reportData.metaStrength}`;
    onComplete(isCorrect, userAnswer);
  };

  const loadSample = () => {
    setReportData({
      goal: task.sampleAnswer.overview.goal,
      kakaoStrength: task.sampleAnswer.kakao.strength,
      kakaoPerformance: task.sampleAnswer.kakao.performance,
      kakaoImprovement: task.sampleAnswer.kakao.improvement,
      metaStrength: task.sampleAnswer.meta.strength,
      metaPerformance: task.sampleAnswer.meta.performance,
      metaImprovement: task.sampleAnswer.meta.improvement,
      naverStrength: task.sampleAnswer.naver.strength,
      naverPerformance: task.sampleAnswer.naver.performance,
      naverImprovement: task.sampleAnswer.naver.improvement,
      insight: task.sampleAnswer.insight,
      recommendation: task.sampleAnswer.recommendation
    });
  };

  const inputStyle = {
    width: '100%',
    padding: '0.75rem',
    border: '2px solid #e0e0e0',
    borderRadius: '8px',
    fontSize: '0.9rem',
    transition: 'border-color 0.2s ease'
  };

  return (
    <div style={{ padding: '2rem', backgroundColor: '#fff', borderRadius: '12px', border: '2px solid #667eea' }}>
      <h4 style={{ marginBottom: '1rem', fontSize: '1.3rem', color: '#667eea' }}>
        📋 {task.title}
      </h4>
      <p style={{ marginBottom: '1.5rem', color: '#666', lineHeight: '1.6' }}>
        {task.description}
      </p>

      {/* 버튼 그룹 */}
      <div style={{ marginBottom: '1.5rem', display: 'flex', gap: '0.5rem', flexWrap: 'wrap' }}>
        <button
          onClick={() => setShowData(!showData)}
          style={{
            padding: '0.5rem 1rem',
            backgroundColor: '#17a2b8',
            color: '#fff',
            border: 'none',
            borderRadius: '6px',
            cursor: 'pointer',
            fontSize: '0.9rem'
          }}
        >
          {showData ? '📊 데이터 숨기기' : '📊 월간 데이터 보기'}
        </button>
        <button
          onClick={() => setShowSample(!showSample)}
          style={{
            padding: '0.5rem 1rem',
            backgroundColor: '#6c757d',
            color: '#fff',
            border: 'none',
            borderRadius: '6px',
            cursor: 'pointer',
            fontSize: '0.9rem'
          }}
        >
          {showSample ? '💡 샘플 숨기기' : '💡 샘플 보기'}
        </button>
        <button
          onClick={loadSample}
          style={{
            padding: '0.5rem 1rem',
            backgroundColor: '#28a745',
            color: '#fff',
            border: 'none',
            borderRadius: '6px',
            cursor: 'pointer',
            fontSize: '0.9rem'
          }}
        >
          📝 샘플 불러오기
        </button>
      </div>

      {/* 월간 데이터 표시 */}
      {showData && (
        <div style={{ marginBottom: '2rem', padding: '1.5rem', backgroundColor: '#f8f9fa', borderRadius: '8px', border: '1px solid #dee2e6' }}>
          <h5 style={{ marginBottom: '1rem' }}>📊 월간 성과 데이터</h5>
          <table style={{ width: '100%', fontSize: '0.85rem', borderCollapse: 'collapse' }}>
            <thead>
              <tr style={{ backgroundColor: '#667eea', color: '#fff' }}>
                <th style={{ padding: '0.5rem', border: '1px solid #ddd' }}>매체</th>
                <th style={{ padding: '0.5rem', border: '1px solid #ddd' }}>예산</th>
                <th style={{ padding: '0.5rem', border: '1px solid #ddd' }}>평균 CTR</th>
                <th style={{ padding: '0.5rem', border: '1px solid #ddd' }}>평균 CVR</th>
                <th style={{ padding: '0.5rem', border: '1px solid #ddd' }}>평균 ROAS</th>
                <th style={{ padding: '0.5rem', border: '1px solid #ddd' }}>총 전환수</th>
                <th style={{ padding: '0.5rem', border: '1px solid #ddd' }}>총 매출</th>
              </tr>
            </thead>
            <tbody>
              <tr style={{ backgroundColor: '#fff9e6' }}>
                <td style={{ padding: '0.5rem', border: '1px solid #ddd', fontWeight: 'bold' }}>카카오 DA</td>
                <td style={{ padding: '0.5rem', border: '1px solid #ddd' }}>{(task.monthlyData.kakao.totalBudget / 10000).toFixed(0)}만원</td>
                <td style={{ padding: '0.5rem', border: '1px solid #ddd' }}>{task.monthlyData.kakao.avgCTR}%</td>
                <td style={{ padding: '0.5rem', border: '1px solid #ddd' }}>{task.monthlyData.kakao.avgCVR}%</td>
                <td style={{ padding: '0.5rem', border: '1px solid #ddd' }}>{task.monthlyData.kakao.avgROAS}%</td>
                <td style={{ padding: '0.5rem', border: '1px solid #ddd' }}>{task.monthlyData.kakao.totalConversions}</td>
                <td style={{ padding: '0.5rem', border: '1px solid #ddd' }}>{(task.monthlyData.kakao.totalRevenue / 10000).toFixed(0)}만원</td>
              </tr>
              <tr style={{ backgroundColor: '#e8f5e9' }}>
                <td style={{ padding: '0.5rem', border: '1px solid #ddd', fontWeight: 'bold' }}>메타 광고</td>
                <td style={{ padding: '0.5rem', border: '1px solid #ddd' }}>{(task.monthlyData.meta.totalBudget / 10000).toFixed(0)}만원</td>
                <td style={{ padding: '0.5rem', border: '1px solid #ddd' }}>{task.monthlyData.meta.avgCTR}%</td>
                <td style={{ padding: '0.5rem', border: '1px solid #ddd' }}>{task.monthlyData.meta.avgCVR}%</td>
                <td style={{ padding: '0.5rem', border: '1px solid #ddd' }}>{task.monthlyData.meta.avgROAS}%</td>
                <td style={{ padding: '0.5rem', border: '1px solid #ddd' }}>{task.monthlyData.meta.totalConversions}</td>
                <td style={{ padding: '0.5rem', border: '1px solid #ddd' }}>{(task.monthlyData.meta.totalRevenue / 10000).toFixed(0)}만원</td>
              </tr>
              <tr style={{ backgroundColor: '#e3f2fd' }}>
                <td style={{ padding: '0.5rem', border: '1px solid #ddd', fontWeight: 'bold' }}>네이버 SA</td>
                <td style={{ padding: '0.5rem', border: '1px solid #ddd' }}>{(task.monthlyData.naver.totalBudget / 10000).toFixed(0)}만원</td>
                <td style={{ padding: '0.5rem', border: '1px solid #ddd' }}>{task.monthlyData.naver.avgCTR}%</td>
                <td style={{ padding: '0.5rem', border: '1px solid #ddd' }}>{task.monthlyData.naver.avgCVR}%</td>
                <td style={{ padding: '0.5rem', border: '1px solid #ddd' }}>{task.monthlyData.naver.avgROAS}%</td>
                <td style={{ padding: '0.5rem', border: '1px solid #ddd' }}>{task.monthlyData.naver.totalConversions}</td>
                <td style={{ padding: '0.5rem', border: '1px solid #ddd' }}>{(task.monthlyData.naver.totalRevenue / 10000).toFixed(0)}만원</td>
              </tr>
            </tbody>
          </table>
        </div>
      )}

      {/* 샘플 답안 */}
      {showSample && (
        <div style={{ marginBottom: '2rem', padding: '1.5rem', backgroundColor: '#f0f4ff', borderRadius: '8px', border: '1px solid #667eea' }}>
          <h5 style={{ marginBottom: '1rem', color: '#667eea' }}>💡 샘플 답안 예시</h5>
          <p style={{ fontSize: '0.85rem', marginBottom: '0.5rem' }}><strong>카카오 강점:</strong> {task.sampleAnswer.kakao.strength}</p>
          <p style={{ fontSize: '0.85rem', marginBottom: '0.5rem' }}><strong>메타 강점:</strong> {task.sampleAnswer.meta.strength}</p>
          <p style={{ fontSize: '0.85rem', marginBottom: '0.5rem' }}><strong>종합 인사이트:</strong> {task.sampleAnswer.insight}</p>
        </div>
      )}

      {/* 보고서 작성 폼 */}
      <div style={{ marginBottom: '2rem', padding: '1.5rem', backgroundColor: '#f8f9fa', borderRadius: '8px' }}>
        <h5 style={{ marginBottom: '1rem', color: '#667eea' }}>1. 캠페인 목표</h5>
        <textarea
          value={reportData.goal}
          onChange={(e) => setReportData({ ...reportData, goal: e.target.value })}
          placeholder="온라인 매출 확대 및 신규 고객 확보..."
          style={{ ...inputStyle, minHeight: '60px', resize: 'vertical' }}
          onFocus={(e) => e.target.style.borderColor = '#667eea'}
          onBlur={(e) => e.target.style.borderColor = '#e0e0e0'}
        />
      </div>

      {/* 카카오 */}
      <div style={{ marginBottom: '2rem', padding: '1.5rem', backgroundColor: '#fff9e6', borderRadius: '8px', border: '2px solid #FFC107' }}>
        <h5 style={{ marginBottom: '1rem', color: '#F57F17' }}>📱 2. 카카오 DA 성과 분석</h5>
        
        <div style={{ marginBottom: '1rem' }}>
          <label style={{ display: 'block', marginBottom: '0.5rem', fontWeight: '600', fontSize: '0.9rem' }}>
            핵심 강점 <span style={{ color: '#f44336' }}>*</span>
          </label>
          <input
            type="text"
            value={reportData.kakaoStrength}
            onChange={(e) => setReportData({ ...reportData, kakaoStrength: e.target.value })}
            placeholder="클릭 유도 강점, CTR 등을 언급"
            style={inputStyle}
            onFocus={(e) => e.target.style.borderColor = '#FFC107'}
            onBlur={(e) => e.target.style.borderColor = '#e0e0e0'}
          />
        </div>

        <div style={{ marginBottom: '1rem' }}>
          <label style={{ display: 'block', marginBottom: '0.5rem', fontWeight: '600', fontSize: '0.9rem' }}>주요 성과</label>
          <textarea
            value={reportData.kakaoPerformance}
            onChange={(e) => setReportData({ ...reportData, kakaoPerformance: e.target.value })}
            placeholder="클릭수, 노출 효과 등"
            style={{ ...inputStyle, minHeight: '60px', resize: 'vertical' }}
            onFocus={(e) => e.target.style.borderColor = '#FFC107'}
            onBlur={(e) => e.target.style.borderColor = '#e0e0e0'}
          />
        </div>

        <div>
          <label style={{ display: 'block', marginBottom: '0.5rem', fontWeight: '600', fontSize: '0.9rem' }}>개선 방향</label>
          <textarea
            value={reportData.kakaoImprovement}
            onChange={(e) => setReportData({ ...reportData, kakaoImprovement: e.target.value })}
            placeholder="랜딩페이지 최적화 등"
            style={{ ...inputStyle, minHeight: '60px', resize: 'vertical' }}
            onFocus={(e) => e.target.style.borderColor = '#FFC107'}
            onBlur={(e) => e.target.style.borderColor = '#e0e0e0'}
          />
        </div>
      </div>

      {/* 메타 */}
      <div style={{ marginBottom: '2rem', padding: '1.5rem', backgroundColor: '#e8f5e9', borderRadius: '8px', border: '2px solid #4CAF50' }}>
        <h5 style={{ marginBottom: '1rem', color: '#2E7D32' }}>📱 3. 메타 광고 성과 분석</h5>
        
        <div style={{ marginBottom: '1rem' }}>
          <label style={{ display: 'block', marginBottom: '0.5rem', fontWeight: '600', fontSize: '0.9rem' }}>
            핵심 강점 <span style={{ color: '#f44336' }}>*</span>
          </label>
          <input
            type="text"
            value={reportData.metaStrength}
            onChange={(e) => setReportData({ ...reportData, metaStrength: e.target.value })}
            placeholder="전환 달성 강점, CVR 등을 언급"
            style={inputStyle}
            onFocus={(e) => e.target.style.borderColor = '#4CAF50'}
            onBlur={(e) => e.target.style.borderColor = '#e0e0e0'}
          />
        </div>

        <div style={{ marginBottom: '1rem' }}>
          <label style={{ display: 'block', marginBottom: '0.5rem', fontWeight: '600', fontSize: '0.9rem' }}>주요 성과</label>
          <textarea
            value={reportData.metaPerformance}
            onChange={(e) => setReportData({ ...reportData, metaPerformance: e.target.value })}
            placeholder="전환수, 매출 기여 등"
            style={{ ...inputStyle, minHeight: '60px', resize: 'vertical' }}
            onFocus={(e) => e.target.style.borderColor = '#4CAF50'}
            onBlur={(e) => e.target.style.borderColor = '#e0e0e0'}
          />
        </div>

        <div>
          <label style={{ display: 'block', marginBottom: '0.5rem', fontWeight: '600', fontSize: '0.9rem' }}>개선 방향</label>
          <textarea
            value={reportData.metaImprovement}
            onChange={(e) => setReportData({ ...reportData, metaImprovement: e.target.value })}
            placeholder="예산 증액, 타겟 확장 등"
            style={{ ...inputStyle, minHeight: '60px', resize: 'vertical' }}
            onFocus={(e) => e.target.style.borderColor = '#4CAF50'}
            onBlur={(e) => e.target.style.borderColor = '#e0e0e0'}
          />
        </div>
      </div>

      {/* 네이버 (선택사항) */}
      <div style={{ marginBottom: '2rem', padding: '1.5rem', backgroundColor: '#e3f2fd', borderRadius: '8px', border: '2px solid #2196F3' }}>
        <h5 style={{ marginBottom: '1rem', color: '#1565C0' }}>🔍 4. 네이버 SA 성과 분석 (선택)</h5>
        
        <div style={{ marginBottom: '1rem' }}>
          <label style={{ display: 'block', marginBottom: '0.5rem', fontWeight: '600', fontSize: '0.9rem' }}>핵심 강점</label>
          <input
            type="text"
            value={reportData.naverStrength}
            onChange={(e) => setReportData({ ...reportData, naverStrength: e.target.value })}
            placeholder="검색 의도 기반, 높은 ROAS 등"
            style={inputStyle}
            onFocus={(e) => e.target.style.borderColor = '#2196F3'}
            onBlur={(e) => e.target.style.borderColor = '#e0e0e0'}
          />
        </div>

        <div style={{ marginBottom: '1rem' }}>
          <label style={{ display: 'block', marginBottom: '0.5rem', fontWeight: '600', fontSize: '0.9rem' }}>주요 성과</label>
          <textarea
            value={reportData.naverPerformance}
            onChange={(e) => setReportData({ ...reportData, naverPerformance: e.target.value })}
            placeholder="ROAS, 전환율 등"
            style={{ ...inputStyle, minHeight: '60px', resize: 'vertical' }}
            onFocus={(e) => e.target.style.borderColor = '#2196F3'}
            onBlur={(e) => e.target.style.borderColor = '#e0e0e0'}
          />
        </div>

        <div>
          <label style={{ display: 'block', marginBottom: '0.5rem', fontWeight: '600', fontSize: '0.9rem' }}>개선 방향</label>
          <textarea
            value={reportData.naverImprovement}
            onChange={(e) => setReportData({ ...reportData, naverImprovement: e.target.value })}
            placeholder="키워드 확장 등"
            style={{ ...inputStyle, minHeight: '60px', resize: 'vertical' }}
            onFocus={(e) => e.target.style.borderColor = '#2196F3'}
            onBlur={(e) => e.target.style.borderColor = '#e0e0e0'}
          />
        </div>
      </div>

      {/* 종합 인사이트 */}
      <div style={{ marginBottom: '2rem', padding: '1.5rem', backgroundColor: '#fff', borderRadius: '8px', border: '2px solid #667eea' }}>
        <h5 style={{ marginBottom: '1rem', color: '#667eea' }}>5. 종합 인사이트 및 제언</h5>
        
        <div style={{ marginBottom: '1rem' }}>
          <label style={{ display: 'block', marginBottom: '0.5rem', fontWeight: '600', fontSize: '0.9rem' }}>
            매체별 역할 및 인사이트 <span style={{ color: '#f44336' }}>*</span>
          </label>
          <textarea
            value={reportData.insight}
            onChange={(e) => setReportData({ ...reportData, insight: e.target.value })}
            placeholder="카카오는 인지도, 메타는 전환, 네이버는 구매... (최소 30자)"
            style={{ ...inputStyle, minHeight: '80px', resize: 'vertical' }}
            onFocus={(e) => e.target.style.borderColor = '#667eea'}
            onBlur={(e) => e.target.style.borderColor = '#e0e0e0'}
          />
          <small style={{ color: '#999' }}>{reportData.insight.length}자</small>
        </div>

        <div>
          <label style={{ display: 'block', marginBottom: '0.5rem', fontWeight: '600', fontSize: '0.9rem' }}>
            다음 달 전략 제언 <span style={{ color: '#f44336' }}>*</span>
          </label>
          <textarea
            value={reportData.recommendation}
            onChange={(e) => setReportData({ ...reportData, recommendation: e.target.value })}
            placeholder="예산 재배분, 매체 시너지 방안 등 (최소 30자)"
            style={{ ...inputStyle, minHeight: '80px', resize: 'vertical' }}
            onFocus={(e) => e.target.style.borderColor = '#667eea'}
            onBlur={(e) => e.target.style.borderColor = '#e0e0e0'}
          />
          <small style={{ color: '#999' }}>{reportData.recommendation.length}자</small>
        </div>
      </div>

      <button
        onClick={handleSubmit}
        style={{
          width: '100%',
          padding: '0.9rem',
          backgroundColor: '#667eea',
          color: '#fff',
          border: 'none',
          borderRadius: '8px',
          fontSize: '1rem',
          fontWeight: 'bold',
          cursor: 'pointer',
          transition: 'all 0.2s ease'
        }}
        onMouseEnter={(e) => e.target.style.backgroundColor = '#5568d3'}
        onMouseLeave={(e) => e.target.style.backgroundColor = '#667eea'}
      >
        📋 월간 보고서 제출
      </button>
    </div>
  );
}

// 웹툰 컷 컴포넌트
function WebtoonCut({ cutData }) {
  const [imageError, setImageError] = useState(false);

  return (
    <div style={styles.cut}>
      {!imageError && cutData.image && (
        <img
          src={cutData.image}
          alt="웹툰 컷"
          style={styles.cutImage}
          onError={() => setImageError(true)}
        />
      )}
      {(imageError || !cutData.image) && (
        <div style={{ 
          width: '100%', 
          height: '400px', 
          background: '#e0e0e0',
          display: 'flex',
          alignItems: 'center',
          justifyContent: 'center',
          borderRadius: '8px',
          marginBottom: '1rem',
          color: '#999',
          fontSize: '1rem'
        }}>
          이미지를 추가해주세요
        </div>
      )}
      <div style={styles.cutText}>
        <p style={{ margin: 0 }}>{cutData.text}</p>
      </div>
    </div>
  );
}

function Header({ setView }) {
  const [showAuthModal, setShowAuthModal] = useState(false);
  const [authMode, setAuthMode] = useState('login'); // 'login' or 'signup'
  const [formData, setFormData] = useState({
    email: '',
    password: '',
    name: '',
    confirmPassword: ''
  });

  const handleAuth = (e) => {
    e.preventDefault();
    if (authMode === 'login') {
      alert(`로그인 성공!\n이메일: ${formData.email}`);
    } else {
      if (formData.password !== formData.confirmPassword) {
        alert('비밀번호가 일치하지 않습니다!');
        return;
      }
      alert(`회원가입 완료!\n환영합니다, ${formData.name}님!`);
    }
    setShowAuthModal(false);
    setFormData({ email: '', password: '', name: '', confirmPassword: '' });
  };

  return (
    <>
    <header style={styles.header}>
      <div style={{ ...styles.container, ...styles.headerContent }}>
          <div style={styles.logo} onClick={() => setView({ page: 'home' })}>미리출근</div>
          <nav style={{ display: 'flex', alignItems: 'center', gap: '1.5rem' }}>
            <a style={styles.navLink} onClick={() => setView({ page: 'myExperience' })}>체험한 프로그램</a>
            <a style={styles.navLink} onClick={() => setView({ page: 'aptitudeTest' })}>나의 직무 성향도</a>
            <a style={styles.navLink} onClick={() => setView({ page: 'popularJobs' })}>인기 있는 직무</a>
            <a style={styles.navLink} onClick={() => setView({ page: 'subscription' })}>구독 및 충전하기</a>
            <a style={styles.navLink} onClick={() => setView({ page: 'payment' })}>결제내역</a>
            <button
              onClick={() => {
                setAuthMode('login');
                setShowAuthModal(true);
              }}
              style={{
                padding: '0.5rem 1.25rem',
                backgroundColor: 'transparent',
                color: '#333',
                border: '2px solid #667eea',
                borderRadius: '8px',
                cursor: 'pointer',
                fontWeight: '600',
                fontSize: '0.95rem',
                transition: 'all 0.3s'
              }}
              onMouseEnter={(e) => {
                e.currentTarget.style.backgroundColor = '#667eea';
                e.currentTarget.style.color = '#fff';
              }}
              onMouseLeave={(e) => {
                e.currentTarget.style.backgroundColor = 'transparent';
                e.currentTarget.style.color = '#333';
              }}
            >
              로그인
            </button>
            <button
              onClick={() => {
                setAuthMode('signup');
                setShowAuthModal(true);
              }}
              style={{
                padding: '0.5rem 1.25rem',
                backgroundColor: '#667eea',
                color: '#fff',
                border: 'none',
                borderRadius: '8px',
                cursor: 'pointer',
                fontWeight: '600',
                fontSize: '0.95rem',
                transition: 'all 0.3s'
              }}
              onMouseEnter={(e) => {
                e.currentTarget.style.backgroundColor = '#5568d3';
              }}
              onMouseLeave={(e) => {
                e.currentTarget.style.backgroundColor = '#667eea';
              }}
            >
              회원가입
            </button>
        </nav>
      </div>
    </header>

      {/* 로그인/회원가입 모달 */}
      {showAuthModal && (
        <div style={{
          position: 'fixed',
          top: 0,
          left: 0,
          right: 0,
          bottom: 0,
          backgroundColor: 'rgba(0,0,0,0.5)',
          display: 'flex',
          alignItems: 'center',
          justifyContent: 'center',
          zIndex: 10000
        }}
        onClick={() => setShowAuthModal(false)}
        >
          <div style={{
            backgroundColor: '#fff',
            borderRadius: '16px',
            padding: '2.5rem',
            width: '90%',
            maxWidth: '420px',
            boxShadow: '0 10px 40px rgba(0,0,0,0.2)',
            position: 'relative'
          }}
          onClick={(e) => e.stopPropagation()}
          >
            {/* 닫기 버튼 */}
            <button
              onClick={() => setShowAuthModal(false)}
              style={{
                position: 'absolute',
                top: '1rem',
                right: '1rem',
                background: 'none',
                border: 'none',
                fontSize: '1.5rem',
                cursor: 'pointer',
                color: '#999',
                padding: '0.5rem'
              }}
            >
              ×
            </button>

            {/* 헤더 */}
            <h2 style={{
              fontSize: '1.75rem',
              fontWeight: '700',
              marginBottom: '0.5rem',
              color: '#333'
            }}>
              {authMode === 'login' ? '로그인' : '회원가입'}
            </h2>
            <p style={{
              color: '#666',
              marginBottom: '2rem',
              fontSize: '0.95rem'
            }}>
              {authMode === 'login' 
                ? '미리출근에 다시 오신 것을 환영합니다!' 
                : '미리출근과 함께 직무 체험을 시작하세요!'}
            </p>

            {/* 폼 */}
            <form onSubmit={handleAuth}>
              {authMode === 'signup' && (
                <div style={{ marginBottom: '1.25rem' }}>
                  <label style={{
                    display: 'block',
                    marginBottom: '0.5rem',
                    fontWeight: '600',
                    color: '#333',
                    fontSize: '0.9rem'
                  }}>
                    이름
                  </label>
                  <input
                    type="text"
                    required
                    value={formData.name}
                    onChange={(e) => setFormData({...formData, name: e.target.value})}
                    style={{
                      width: '100%',
                      padding: '0.85rem',
                      border: '2px solid #e0e0e0',
                      borderRadius: '8px',
                      fontSize: '1rem',
                      transition: 'border-color 0.3s'
                    }}
                    onFocus={(e) => e.currentTarget.style.borderColor = '#667eea'}
                    onBlur={(e) => e.currentTarget.style.borderColor = '#e0e0e0'}
                    placeholder="홍길동"
                  />
                </div>
              )}

              <div style={{ marginBottom: '1.25rem' }}>
                <label style={{
                  display: 'block',
                  marginBottom: '0.5rem',
                  fontWeight: '600',
                  color: '#333',
                  fontSize: '0.9rem'
                }}>
                  이메일
                </label>
                <input
                  type="email"
                  required
                  value={formData.email}
                  onChange={(e) => setFormData({...formData, email: e.target.value})}
                  style={{
                    width: '100%',
                    padding: '0.85rem',
                    border: '2px solid #e0e0e0',
                    borderRadius: '8px',
                    fontSize: '1rem',
                    transition: 'border-color 0.3s'
                  }}
                  onFocus={(e) => e.currentTarget.style.borderColor = '#667eea'}
                  onBlur={(e) => e.currentTarget.style.borderColor = '#e0e0e0'}
                  placeholder="example@email.com"
                />
              </div>

              <div style={{ marginBottom: authMode === 'login' ? '1.5rem' : '1.25rem' }}>
                <label style={{
                  display: 'block',
                  marginBottom: '0.5rem',
                  fontWeight: '600',
                  color: '#333',
                  fontSize: '0.9rem'
                }}>
                  비밀번호
                </label>
                <input
                  type="password"
                  required
                  value={formData.password}
                  onChange={(e) => setFormData({...formData, password: e.target.value})}
                  style={{
                    width: '100%',
                    padding: '0.85rem',
                    border: '2px solid #e0e0e0',
                    borderRadius: '8px',
                    fontSize: '1rem',
                    transition: 'border-color 0.3s'
                  }}
                  onFocus={(e) => e.currentTarget.style.borderColor = '#667eea'}
                  onBlur={(e) => e.currentTarget.style.borderColor = '#e0e0e0'}
                  placeholder="••••••••"
                />
              </div>

              {authMode === 'signup' && (
                <div style={{ marginBottom: '1.5rem' }}>
                  <label style={{
                    display: 'block',
                    marginBottom: '0.5rem',
                    fontWeight: '600',
                    color: '#333',
                    fontSize: '0.9rem'
                  }}>
                    비밀번호 확인
                  </label>
                  <input
                    type="password"
                    required
                    value={formData.confirmPassword}
                    onChange={(e) => setFormData({...formData, confirmPassword: e.target.value})}
                    style={{
                      width: '100%',
                      padding: '0.85rem',
                      border: '2px solid #e0e0e0',
                      borderRadius: '8px',
                      fontSize: '1rem',
                      transition: 'border-color 0.3s'
                    }}
                    onFocus={(e) => e.currentTarget.style.borderColor = '#667eea'}
                    onBlur={(e) => e.currentTarget.style.borderColor = '#e0e0e0'}
                    placeholder="••••••••"
                  />
                </div>
              )}

              <button
                type="submit"
                style={{
                  width: '100%',
                  padding: '1rem',
                  backgroundColor: '#667eea',
                  color: '#fff',
                  border: 'none',
                  borderRadius: '8px',
                  fontSize: '1.05rem',
                  fontWeight: '700',
                  cursor: 'pointer',
                  transition: 'background-color 0.3s'
                }}
                onMouseEnter={(e) => e.currentTarget.style.backgroundColor = '#5568d3'}
                onMouseLeave={(e) => e.currentTarget.style.backgroundColor = '#667eea'}
              >
                {authMode === 'login' ? '로그인' : '회원가입'}
              </button>
            </form>

            {/* 전환 링크 */}
            <p style={{
              textAlign: 'center',
              marginTop: '1.5rem',
              color: '#666',
              fontSize: '0.9rem'
            }}>
              {authMode === 'login' ? (
                <>
                  계정이 없으신가요?{' '}
                  <span
                    onClick={() => setAuthMode('signup')}
                    style={{
                      color: '#667eea',
                      fontWeight: '600',
                      cursor: 'pointer',
                      textDecoration: 'underline'
                    }}
                  >
                    회원가입
                  </span>
                </>
              ) : (
                <>
                  이미 계정이 있으신가요?{' '}
                  <span
                    onClick={() => setAuthMode('login')}
                    style={{
                      color: '#667eea',
                      fontWeight: '600',
                      cursor: 'pointer',
                      textDecoration: 'underline'
                    }}
                  >
                    로그인
                  </span>
                </>
              )}
            </p>
          </div>
        </div>
      )}
    </>
  );
}

// === 과제 1: 마케팅 지표 분석 및 정리 ===
function MetricsAnalysisTask({ onComplete }) {
  const [data, setData] = useState({
    totalRevenue: '',
    avgCac: '',
    totalConversions: '',
    bestChannel: '',
    worstChannel: ''
  });

  const [showHint, setShowHint] = useState(false);
  const [showAnswer, setShowAnswer] = useState(false);

  // 정답: 총 매출 8,750,000원, 평균 CAC 21,875원, 총 전환수 350명, 최고 채널 검색광고, 최저 채널 디스플레이
  const correctAnswers = {
    totalRevenue: '8750000',
    avgCac: '21875',
    totalConversions: '350',
    bestChannel: '검색광고',
    worstChannel: '디스플레이'
  };

  const handleSubmit = () => {
    const isCorrect = 
      data.totalRevenue === correctAnswers.totalRevenue &&
      data.avgCac === correctAnswers.avgCac &&
      data.totalConversions === correctAnswers.totalConversions &&
      data.bestChannel === correctAnswers.bestChannel &&
      data.worstChannel === correctAnswers.worstChannel;
    
    const userAnswer = `총매출: ${data.totalRevenue}원, 평균CAC: ${data.avgCac}원, 총전환: ${data.totalConversions}명, 최고: ${data.bestChannel}, 최저: ${data.worstChannel}`;
    onComplete(isCorrect, userAnswer);
  };

  const tableStyle = {
    table: { width: '100%', borderCollapse: 'collapse', marginBottom: '1rem', fontSize: '0.9rem' },
    th: { border: '1px solid #ddd', padding: '0.6rem', backgroundColor: '#2c5282', color: '#fff', fontWeight: 'bold', fontSize: '0.85rem' },
    td: { border: '1px solid #ddd', padding: '0.6rem', textAlign: 'center' },
    tdLeft: { border: '1px solid #ddd', padding: '0.6rem', textAlign: 'left', fontWeight: 'bold' },
    input: { width: '100%', padding: '0.5rem', border: '2px solid #667eea', borderRadius: '4px', fontSize: '0.95rem' },
    label: { fontSize: '0.85rem', color: '#666', display: 'block', marginBottom: '0.25rem', fontWeight: 'bold' }
  };

  return (
    <div>
      <h4>📊 과제 1: 채널별 마케팅 데이터 분석 및 계산</h4>
      <p style={{ color: '#d63031', marginBottom: '1rem', fontWeight: 'bold', fontSize: '0.95rem' }}>
        ⚠️ 아래 엑셀 데이터를 분석하여 총합, 평균, 최고/최저 채널을 직접 계산해서 입력하세요!
      </p>
      
      {/* 엑셀 형식 데이터 테이블 */}
      <div style={{ overflowX: 'auto', marginBottom: '1.5rem', border: '2px solid #2c5282', borderRadius: '8px' }}>
        <table style={tableStyle.table}>
          <thead>
            <tr>
              <th style={tableStyle.th}>채널명</th>
              <th style={tableStyle.th}>광고비 (원)</th>
              <th style={tableStyle.th}>노출수</th>
              <th style={tableStyle.th}>클릭수</th>
              <th style={tableStyle.th}>전환수</th>
              <th style={tableStyle.th}>매출 (원)</th>
              <th style={tableStyle.th}>CTR (%)</th>
            </tr>
          </thead>
          <tbody>
            <tr>
              <td style={tableStyle.tdLeft}>검색광고</td>
              <td style={tableStyle.td}>2,500,000</td>
              <td style={tableStyle.td}>120,000</td>
              <td style={tableStyle.td}>3,600</td>
              <td style={tableStyle.td}>120</td>
              <td style={tableStyle.td}>3,600,000</td>
              <td style={tableStyle.td}>3.0</td>
            </tr>
            <tr>
              <td style={tableStyle.tdLeft}>SNS광고</td>
              <td style={tableStyle.td}>1,800,000</td>
              <td style={tableStyle.td}>200,000</td>
              <td style={tableStyle.td}>4,000</td>
              <td style={tableStyle.td}>80</td>
              <td style={tableStyle.td}>2,400,000</td>
              <td style={tableStyle.td}>2.0</td>
            </tr>
            <tr>
              <td style={tableStyle.tdLeft}>유튜브</td>
              <td style={tableStyle.td}>2,200,000</td>
              <td style={tableStyle.td}>300,000</td>
              <td style={tableStyle.td}>4,500</td>
              <td style={tableStyle.td}>100</td>
              <td style={tableStyle.td}>2,000,000</td>
              <td style={tableStyle.td}>1.5</td>
            </tr>
            <tr>
              <td style={tableStyle.tdLeft}>디스플레이</td>
              <td style={tableStyle.td}>1,000,000</td>
              <td style={tableStyle.td}>500,000</td>
              <td style={tableStyle.td}>2,500</td>
              <td style={tableStyle.td}>50</td>
              <td style={tableStyle.td}>750,000</td>
              <td style={tableStyle.td}>0.5</td>
            </tr>
            <tr style={{ backgroundColor: '#f0f4ff' }}>
              <td style={{...tableStyle.tdLeft, fontWeight: 'bold'}}>합계</td>
              <td style={{...tableStyle.td, fontWeight: 'bold'}}>7,500,000</td>
              <td style={{...tableStyle.td, fontWeight: 'bold'}}>1,120,000</td>
              <td style={{...tableStyle.td, fontWeight: 'bold'}}>14,600</td>
              <td style={{...tableStyle.td, fontWeight: 'bold'}}>350</td>
              <td style={{...tableStyle.td, fontWeight: 'bold'}}>?</td>
              <td style={{...tableStyle.td, fontWeight: 'bold'}}>-</td>
            </tr>
          </tbody>
        </table>
      </div>

      {/* 힌트 버튼 */}
      <div style={{ display: 'flex', gap: '0.5rem', marginBottom: '1rem' }}>
        <button 
          onClick={() => setShowHint(!showHint)}
          style={{ 
            padding: '0.75rem 1.5rem', 
            background: '#ffc107', 
            color: '#fff', 
            border: 'none', 
            borderRadius: '8px', 
            cursor: 'pointer',
            fontWeight: 'bold',
            fontSize: '0.95rem'
          }}
        >
          {showHint ? '힌트 숨기기' : '💡 힌트 보기'}
        </button>
        <button 
          onClick={() => setShowAnswer(!showAnswer)}
          style={{ 
            padding: '0.75rem 1.5rem', 
            background: '#52c41a', 
            color: '#fff', 
            border: 'none', 
            borderRadius: '8px', 
            cursor: 'pointer',
            fontWeight: 'bold',
            fontSize: '0.95rem'
          }}
        >
          {showAnswer ? '정답 숨기기' : '✅ 정답 보기'}
        </button>
      </div>

      {/* 힌트 표시 */}
      {showHint && (
        <div style={{ background: '#fff3cd', padding: '1rem', marginBottom: '1.5rem', borderRadius: '8px', border: '1px solid #ffc107' }}>
          <h5 style={{ color: '#856404', marginTop: 0, fontSize: '0.95rem' }}>💡 계산 힌트</h5>
          <ul style={{ margin: 0, paddingLeft: '1.5rem', color: '#856404', fontSize: '0.85rem' }}>
            <li>총 매출: 각 채널의 매출을 모두 합산</li>
            <li>평균 CAC: 전체 광고비 ÷ 전체 전환수</li>
            <li>최고/최저 채널: ROAS(매출÷광고비)가 가장 높은/낮은 채널명</li>
          </ul>
        </div>
      )}

      {/* 정답 표시 */}
      {showAnswer && (
        <div style={{ background: '#d4edda', padding: '1rem', marginBottom: '1.5rem', borderRadius: '8px', border: '2px solid #52c41a' }}>
          <h5 style={{ color: '#155724', marginTop: 0, fontSize: '0.95rem' }}>✅ 정답</h5>
          <ul style={{ margin: 0, paddingLeft: '1.5rem', color: '#155724', fontSize: '0.9rem', fontWeight: 'bold' }}>
            <li>총 매출: <span style={{ color: '#d63031' }}>8750000</span>원</li>
            <li>평균 CAC: <span style={{ color: '#d63031' }}>21875</span>원</li>
            <li>총 전환수: <span style={{ color: '#d63031' }}>350</span>명</li>
            <li>최고 채널: <span style={{ color: '#d63031' }}>검색광고</span> (ROAS 144%)</li>
            <li>최저 채널: <span style={{ color: '#d63031' }}>디스플레이</span> (ROAS 75%)</li>
          </ul>
        </div>
      )}

      {/* 답안 입력 폼 */}
      <div style={{ background: '#f8f9fa', padding: '1.5rem', borderRadius: '8px', border: '2px solid #667eea' }}>
        <h5 style={{ color: '#667eea', marginTop: 0 }}>📝 계산 결과 입력</h5>
        
        <div style={{ marginBottom: '1rem' }}>
          <label style={tableStyle.label}>1. 총 매출 (원) - 소수점 없이</label>
          <input
            type="text"
            style={tableStyle.input}
            value={data.totalRevenue}
            onChange={(e) => setData({...data, totalRevenue: e.target.value})}
            placeholder="예: 8750000"
          />
        </div>

        <div style={{ marginBottom: '1rem' }}>
          <label style={tableStyle.label}>2. 평균 CAC (원) - 소수점 없이 반올림</label>
          <input
            type="text"
            style={tableStyle.input}
            value={data.avgCac}
            onChange={(e) => setData({...data, avgCac: e.target.value})}
            placeholder="예: 21875"
          />
        </div>

        <div style={{ marginBottom: '1rem' }}>
          <label style={tableStyle.label}>3. 총 전환수 (명)</label>
          <input
            type="text"
            style={tableStyle.input}
            value={data.totalConversions}
            onChange={(e) => setData({...data, totalConversions: e.target.value})}
            placeholder="예: 350"
          />
        </div>

        <div style={{ marginBottom: '1rem' }}>
          <label style={tableStyle.label}>4. ROAS가 가장 높은 채널명</label>
          <input
            type="text"
            style={tableStyle.input}
            value={data.bestChannel}
            onChange={(e) => setData({...data, bestChannel: e.target.value})}
            placeholder="검색광고, SNS광고, 유튜브, 디스플레이 중 하나"
          />
        </div>

        <div style={{ marginBottom: '1rem' }}>
          <label style={tableStyle.label}>5. ROAS가 가장 낮은 채널명</label>
          <input
            type="text"
            style={tableStyle.input}
            value={data.worstChannel}
            onChange={(e) => setData({...data, worstChannel: e.target.value})}
            placeholder="검색광고, SNS광고, 유튜브, 디스플레이 중 하나"
          />
        </div>
      </div>

      <button style={{...styles.startButton, width: '100%', marginTop: '1rem', padding: '1rem', fontSize: '1.1rem'}} onClick={handleSubmit}>
        제출하기
      </button>
    </div>
  );
}

// === 과제 2: 주요 타겟 및 메인 KPI 설정 ===
function TargetKPITask({ onComplete }) {
  const [data, setData] = useState({
    targetAge: '',
    targetGender: '',
    targetInterest: '',
    kpiMetric: '',
    kpiCurrent: '',
    kpiTarget: '',
    kpiPeriod: ''
  });

  const [showHint, setShowHint] = useState(false);
  const [showAnswer, setShowAnswer] = useState(false);

  const handleSubmit = () => {
    // 모든 필드가 입력되었는지 확인
    const allFilled = Object.values(data).every(val => val.trim() !== '');
    if (!allFilled) {
      alert('모든 항목을 입력해주세요!');
      return;
    }

    // 간단한 검증
    const isValid = 
      data.targetAge.length >= 3 &&
      data.targetGender.length >= 2 &&
      data.targetInterest.length >= 5 &&
      data.kpiMetric.length >= 3 &&
      data.kpiCurrent.length >= 1 &&
      data.kpiTarget.length >= 1 &&
      data.kpiPeriod.length >= 2;

    const userAnswer = `타겟: ${data.targetAge}/${data.targetGender}/${data.targetInterest} | KPI: ${data.kpiMetric} ${data.kpiCurrent}→${data.kpiTarget} (${data.kpiPeriod})`;
    onComplete(isValid, userAnswer);
  };

  const inputStyle = {
    width: '100%',
    padding: '0.75rem',
    border: '2px solid #667eea',
    borderRadius: '4px',
    fontSize: '0.95rem'
  };

  return (
    <div>
      <h4>🎯 과제 2: 타겟 페르소나 및 핵심 KPI 상세 설정</h4>
      <p style={{ color: '#d63031', marginBottom: '1rem', fontWeight: 'bold', fontSize: '0.95rem' }}>
        ⚠️ 과제 1에서 분석한 데이터를 기반으로 구체적인 타겟과 측정 가능한 KPI를 설정하세요!
      </p>

      {/* 과제 1 데이터 요약 */}
      <div style={{ background: '#e7f3ff', padding: '1rem', marginBottom: '1.5rem', borderRadius: '8px', border: '2px solid #4a90e2' }}>
        <h5 style={{ color: '#1976d2', marginTop: 0 }}>� 과제 1 분석 결과 요약</h5>
        <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: '0.5rem', fontSize: '0.9rem' }}>
          <div>✓ 총 매출: 8,750,000원</div>
          <div>✓ 평균 CAC: 21,875원</div>
          <div>✓ 총 전환: 350명</div>
          <div>✓ 최고 채널: 검색광고 (ROAS 144%)</div>
          <div style={{ gridColumn: '1 / -1' }}>✓ 최저 채널: 디스플레이 (ROAS 75%)</div>
        </div>
      </div>

      {/* 타겟 페르소나 설정 섹션 */}
      <div style={{ background: '#f8f9fa', padding: '1.5rem', marginBottom: '1.5rem', borderRadius: '8px', border: '2px solid #667eea' }}>
        <h5 style={{ color: '#667eea', marginTop: 0, marginBottom: '1rem' }}>👤 Part 1: 타겟 페르소나 정의</h5>
        
        <div style={{ marginBottom: '1rem' }}>
          <label style={{ display: 'block', marginBottom: '0.5rem', fontWeight: 'bold', fontSize: '0.9rem' }}>
            1. 주요 연령대 (예: 25-34세, 35-44세)
          </label>
          <input
            type="text"
            style={inputStyle}
            value={data.targetAge}
            onChange={(e) => setData({...data, targetAge: e.target.value})}
            placeholder="예: 25-34세"
          />
        </div>

        <div style={{ marginBottom: '1rem' }}>
          <label style={{ display: 'block', marginBottom: '0.5rem', fontWeight: 'bold', fontSize: '0.9rem' }}>
            2. 성별 (예: 남성, 여성, 전체)
          </label>
          <input
            type="text"
            style={inputStyle}
            value={data.targetGender}
            onChange={(e) => setData({...data, targetGender: e.target.value})}
            placeholder="예: 남성"
          />
        </div>

        <div style={{ marginBottom: '0' }}>
          <label style={{ display: 'block', marginBottom: '0.5rem', fontWeight: 'bold', fontSize: '0.9rem' }}>
            3. 핵심 관심사/니즈 (구체적으로)
          </label>
          <input
            type="text"
            style={inputStyle}
            value={data.targetInterest}
            onChange={(e) => setData({...data, targetInterest: e.target.value})}
            placeholder="예: 업무 효율 향상, 시간 관리 솔루션"
          />
        </div>
      </div>

      {/* KPI 설정 섹션 */}
      <div style={{ background: '#fff3cd', padding: '1.5rem', borderRadius: '8px', border: '2px solid #ffc107' }}>
        <h5 style={{ color: '#856404', marginTop: 0, marginBottom: '1rem' }}>📈 Part 2: 메인 KPI 설정 (SMART 기준)</h5>
        
        <div style={{ marginBottom: '1rem' }}>
          <label style={{ display: 'block', marginBottom: '0.5rem', fontWeight: 'bold', fontSize: '0.9rem' }}>
            4. KPI 지표명 (CAC, ROAS, 전환수, CVR 등)
          </label>
          <input
            type="text"
            style={inputStyle}
            value={data.kpiMetric}
            onChange={(e) => setData({...data, kpiMetric: e.target.value})}
            placeholder="예: CAC"
          />
        </div>

        <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: '1rem', marginBottom: '1rem' }}>
          <div>
            <label style={{ display: 'block', marginBottom: '0.5rem', fontWeight: 'bold', fontSize: '0.9rem' }}>
              5. 현재 값
            </label>
            <input
              type="text"
              style={inputStyle}
              value={data.kpiCurrent}
              onChange={(e) => setData({...data, kpiCurrent: e.target.value})}
              placeholder="예: 21875원"
            />
          </div>
          <div>
            <label style={{ display: 'block', marginBottom: '0.5rem', fontWeight: 'bold', fontSize: '0.9rem' }}>
              6. 목표 값
            </label>
            <input
              type="text"
              style={inputStyle}
              value={data.kpiTarget}
              onChange={(e) => setData({...data, kpiTarget: e.target.value})}
              placeholder="예: 18000원"
            />
          </div>
        </div>

        <div>
          <label style={{ display: 'block', marginBottom: '0.5rem', fontWeight: 'bold', fontSize: '0.9rem' }}>
            7. 달성 기한
          </label>
          <input
            type="text"
            style={inputStyle}
            value={data.kpiPeriod}
            onChange={(e) => setData({...data, kpiPeriod: e.target.value})}
            placeholder="예: 1분기 내, 3개월 내"
          />
        </div>
      </div>

      {/* 힌트 및 정답 버튼 */}
      <div style={{ display: 'flex', gap: '0.5rem', marginBottom: '1rem' }}>
        <button 
          onClick={() => setShowHint(!showHint)}
          style={{ 
            padding: '0.75rem 1.5rem', 
            background: '#ffc107', 
            color: '#fff', 
            border: 'none', 
            borderRadius: '8px', 
            cursor: 'pointer',
            fontWeight: 'bold',
            fontSize: '0.95rem'
          }}
        >
          {showHint ? '힌트 숨기기' : '💡 힌트 보기'}
        </button>
        <button 
          onClick={() => setShowAnswer(!showAnswer)}
          style={{ 
            padding: '0.75rem 1.5rem', 
            background: '#52c41a', 
            color: '#fff', 
            border: 'none', 
            borderRadius: '8px', 
            cursor: 'pointer',
            fontWeight: 'bold',
            fontSize: '0.95rem'
          }}
        >
          {showAnswer ? '정답 숨기기' : '✅ 정답 예시 보기'}
        </button>
      </div>

      {/* 힌트 표시 */}
      {showHint && (
        <div style={{ background: '#fff3cd', padding: '1rem', marginBottom: '1rem', borderRadius: '8px', border: '1px solid #ffc107' }}>
          <h5 style={{ color: '#856404', marginTop: 0, fontSize: '0.95rem' }}>💡 작성 힌트</h5>
          <ul style={{ margin: 0, paddingLeft: '1.5rem', color: '#856404', fontSize: '0.85rem' }}>
            <li>타겟 페르소나: 과제 1의 데이터에서 가장 효율적인 채널(검색광고)을 고려</li>
            <li>연령대: 25-34세가 주요 타겟</li>
            <li>KPI: 과제 1에서 계산한 평균 CAC(21,875원)를 개선하는 목표 설정</li>
            <li>SMART 기준: 구체적이고, 측정 가능하며, 달성 가능한 목표로 작성</li>
          </ul>
        </div>
      )}

      {/* 정답 예시 표시 */}
      {showAnswer && (
        <div style={{ background: '#d4edda', padding: '1rem', marginBottom: '1rem', borderRadius: '8px', border: '2px solid #52c41a' }}>
          <h5 style={{ color: '#155724', marginTop: 0, fontSize: '0.95rem' }}>✅ 정답 예시</h5>
          <div style={{ color: '#155724', fontSize: '0.9rem' }}>
            <p><strong>1. 연령대:</strong> <span style={{ color: '#d63031' }}>25-34세</span></p>
            <p><strong>2. 성별:</strong> <span style={{ color: '#d63031' }}>남성</span> 또는 전체</p>
            <p><strong>3. 관심사:</strong> <span style={{ color: '#d63031' }}>업무 효율 향상, 생산성 도구</span></p>
            <p><strong>4. KPI 지표:</strong> <span style={{ color: '#d63031' }}>CAC</span> 또는 ROAS</p>
            <p><strong>5. 현재 값:</strong> <span style={{ color: '#d63031' }}>21875원</span></p>
            <p><strong>6. 목표 값:</strong> <span style={{ color: '#d63031' }}>18000원</span> (약 18% 개선)</p>
            <p><strong>7. 달성 기한:</strong> <span style={{ color: '#d63031' }}>1분기 내</span> 또는 3개월</p>
          </div>
        </div>
      )}

      <button style={{...styles.startButton, width: '100%', marginTop: '1rem', padding: '1rem', fontSize: '1.1rem'}} onClick={handleSubmit}>
        제출하기
      </button>
    </div>
  );
}

// === 과제 3: 광고 채널 선택 ===
// === 과제 3: 광고 예산 배분 및 채널 믹스 최적화 ===
function ChannelSelectionTask({ onComplete }) {
  const [budgets, setBudgets] = useState({
    search: '',
    sns: '',
    youtube: '',
    display: ''
  });
  
  const [expectedConversions, setExpectedConversions] = useState('');
  const [showHint, setShowHint] = useState(false);
  const [showAnswer, setShowAnswer] = useState(false);

  // 정답: 검색광고 40%, SNS 30%, 유튜브 20%, 디스플레이 10% (총 100%)
  // 예상 전환수: 대략 238명 (검색 114, SNS 67, 유튜브 45, 디스플레이 12)
  const handleSubmit = () => {
    const total = Number(budgets.search || 0) + Number(budgets.sns || 0) + 
                  Number(budgets.youtube || 0) + Number(budgets.display || 0);
    
    if (total !== 100) {
      alert(`전체 예산 비율의 합이 ${total}%입니다. 정확히 100%가 되어야 합니다!`);
      return;
    }

    // 예산 배분이 합리적인지 체크
    const searchBudget = Number(budgets.search || 0);
    const snsBudget = Number(budgets.sns || 0);
    const youtubeBudget = Number(budgets.youtube || 0);
    const displayBudget = Number(budgets.display || 0);

    // 검색광고가 가장 많고, 디스플레이가 가장 적어야 함
    const isValidAllocation = 
      searchBudget >= 35 && searchBudget <= 45 &&  // 검색 35-45%
      snsBudget >= 25 && snsBudget <= 35 &&        // SNS 25-35%
      youtubeBudget >= 15 && youtubeBudget <= 25 && // 유튜브 15-25%
      displayBudget >= 5 && displayBudget <= 15;    // 디스플레이 5-15%

    const expectedNum = Number(expectedConversions || 0);
    const isValidExpectation = expectedNum >= 220 && expectedNum <= 250; // 예상 230~240명

    const isSuccess = isValidAllocation && isValidExpectation;

    const userAnswer = `검색${budgets.search}% SNS${budgets.sns}% 유튜브${budgets.youtube}% 디스플레이${budgets.display}% | 예상전환: ${expectedConversions}명`;
    onComplete(isSuccess, userAnswer);
  };

  const inputStyle = {
    width: '100%',
    padding: '0.6rem',
    border: '2px solid #667eea',
    borderRadius: '4px',
    fontSize: '1rem',
    textAlign: 'center',
    fontWeight: 'bold'
  };

  const tableStyle = {
    table: { width: '100%', borderCollapse: 'collapse', marginBottom: '1rem', fontSize: '0.9rem' },
    th: { border: '1px solid #ddd', padding: '0.6rem', backgroundColor: '#2c5282', color: '#fff', fontWeight: 'bold', fontSize: '0.85rem' },
    td: { border: '1px solid #ddd', padding: '0.6rem', textAlign: 'center' },
    tdLeft: { border: '1px solid #ddd', padding: '0.6rem', textAlign: 'left', fontWeight: 'bold' }
  };

  return (
    <div>
      <h4>💰 과제 3: 광고 예산 배분 및 전환 예측</h4>
      <p style={{ color: '#d63031', marginBottom: '1rem', fontWeight: 'bold', fontSize: '0.95rem' }}>
        ⚠️ 총 예산 5,000,000원을 ROAS 기반으로 4개 채널에 최적 배분하고, 예상 전환수를 계산하세요!
      </p>

      {/* 과제 1 데이터 참조 */}
      <div style={{ background: '#e7f3ff', padding: '1rem', marginBottom: '1.5rem', borderRadius: '8px', border: '2px solid #4a90e2' }}>
        <h5 style={{ color: '#1976d2', marginTop: 0 }}>📊 과제 1의 채널별 성과 데이터 (참고)</h5>
        <div style={{ overflowX: 'auto' }}>
          <table style={tableStyle.table}>
            <thead>
              <tr>
                <th style={tableStyle.th}>채널</th>
                <th style={tableStyle.th}>광고비</th>
                <th style={tableStyle.th}>전환수</th>
                <th style={tableStyle.th}>CAC</th>
                <th style={tableStyle.th}>ROAS</th>
              </tr>
            </thead>
            <tbody>
              <tr>
                <td style={tableStyle.tdLeft}>검색광고</td>
                <td style={tableStyle.td}>2,500,000원</td>
                <td style={tableStyle.td}>120명</td>
                <td style={tableStyle.td}>20,833원</td>
                <td style={tableStyle.td}>144%</td>
              </tr>
              <tr>
                <td style={tableStyle.tdLeft}>SNS광고</td>
                <td style={tableStyle.td}>1,800,000원</td>
                <td style={tableStyle.td}>80명</td>
                <td style={tableStyle.td}>22,500원</td>
                <td style={tableStyle.td}>133%</td>
              </tr>
              <tr>
                <td style={tableStyle.tdLeft}>유튜브</td>
                <td style={tableStyle.td}>2,200,000원</td>
                <td style={tableStyle.td}>100명</td>
                <td style={tableStyle.td}>22,000원</td>
                <td style={tableStyle.td}>91%</td>
              </tr>
              <tr>
                <td style={tableStyle.tdLeft}>디스플레이</td>
                <td style={tableStyle.td}>1,000,000원</td>
                <td style={tableStyle.td}>50명</td>
                <td style={tableStyle.td}>20,000원</td>
                <td style={tableStyle.td}>75%</td>
              </tr>
            </tbody>
          </table>
        </div>
      </div>

      {/* 힌트 및 정답 버튼 */}
      <div style={{ display: 'flex', gap: '0.5rem', marginBottom: '1rem' }}>
        <button 
          onClick={() => setShowHint(!showHint)}
          style={{ 
            padding: '0.75rem 1.5rem', 
            background: '#ffc107', 
            color: '#fff', 
            border: 'none', 
            borderRadius: '8px', 
            cursor: 'pointer',
            fontWeight: 'bold',
            fontSize: '0.95rem'
          }}
        >
          {showHint ? '힌트 숨기기' : '💡 힌트 보기'}
        </button>
        <button 
          onClick={() => setShowAnswer(!showAnswer)}
          style={{ 
            padding: '0.75rem 1.5rem', 
            background: '#52c41a', 
            color: '#fff', 
            border: 'none', 
            borderRadius: '8px', 
            cursor: 'pointer',
            fontWeight: 'bold',
            fontSize: '0.95rem'
          }}
        >
          {showAnswer ? '정답 숨기기' : '✅ 정답 보기'}
        </button>
      </div>

      {/* 힌트 표시 */}
      {showHint && (
        <div style={{ background: '#fff3cd', padding: '1rem', marginBottom: '1.5rem', borderRadius: '8px', border: '1px solid #ffc107' }}>
          <h5 style={{ color: '#856404', marginTop: 0, fontSize: '0.95rem' }}>💡 예산 배분 전략 힌트</h5>
          <ul style={{ margin: 0, paddingLeft: '1.5rem', color: '#856404', fontSize: '0.85rem' }}>
            <li>ROAS가 높은 채널에 더 많은 예산 배분</li>
            <li>검색광고: ROAS 144% (가장 효율적)</li>
            <li>SNS광고: ROAS 133% (두 번째)</li>
            <li>디스플레이: ROAS 75% (가장 비효율적, 최소 배분)</li>
            <li>예상 전환수 = (배분 예산 ÷ CAC) × 각 채널별 합산</li>
          </ul>
        </div>
      )}

      {/* 정답 표시 */}
      {showAnswer && (
        <div style={{ background: '#d4edda', padding: '1rem', marginBottom: '1.5rem', borderRadius: '8px', border: '2px solid #52c41a' }}>
          <h5 style={{ color: '#155724', marginTop: 0, fontSize: '0.95rem' }}>✅ 정답</h5>
          <div style={{ color: '#155724', fontSize: '0.9rem', fontWeight: 'bold' }}>
            <p>💰 <strong>예산 배분:</strong></p>
            <ul style={{ marginTop: '0.5rem', paddingLeft: '1.5rem' }}>
              <li>검색광고: <span style={{ color: '#d63031' }}>40%</span> (2,000,000원)</li>
              <li>SNS광고: <span style={{ color: '#d63031' }}>30%</span> (1,500,000원)</li>
              <li>유튜브: <span style={{ color: '#d63031' }}>20%</span> (1,000,000원)</li>
              <li>디스플레이: <span style={{ color: '#d63031' }}>10%</span> (500,000원)</li>
            </ul>
            <p style={{ marginTop: '1rem' }}>📈 <strong>예상 전환수:</strong></p>
            <ul style={{ marginTop: '0.5rem', paddingLeft: '1.5rem' }}>
              <li>검색: 2,000,000 ÷ 20,833 ≈ 96명</li>
              <li>SNS: 1,500,000 ÷ 22,500 ≈ 67명</li>
              <li>유튜브: 1,000,000 ÷ 22,000 ≈ 45명</li>
              <li>디스플레이: 500,000 ÷ 20,000 = 25명</li>
              <li><strong>총 예상 전환:</strong> <span style={{ color: '#d63031', fontSize: '1.1rem' }}>233명</span></li>
            </ul>
          </div>
        </div>
      )}

      {/* 예산 배분 입력 폼 */}
      <div style={{ background: '#f8f9fa', padding: '1.5rem', marginBottom: '1rem', borderRadius: '8px', border: '2px solid #667eea' }}>
        <h5 style={{ color: '#667eea', marginTop: 0 }}>📝 총 예산 5,000,000원 배분 계획 (비율로 입력)</h5>
        
        <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: '1rem', marginBottom: '1rem' }}>
          <div>
            <label style={{ display: 'block', marginBottom: '0.5rem', fontWeight: 'bold', fontSize: '0.9rem' }}>
              검색광고 (%)
            </label>
            <input
              type="number"
              style={inputStyle}
              value={budgets.search}
              onChange={(e) => setBudgets({...budgets, search: e.target.value})}
              placeholder="40"
              min="0"
              max="100"
            />
          </div>
          <div>
            <label style={{ display: 'block', marginBottom: '0.5rem', fontWeight: 'bold', fontSize: '0.9rem' }}>
              SNS광고 (%)
            </label>
            <input
              type="number"
              style={inputStyle}
              value={budgets.sns}
              onChange={(e) => setBudgets({...budgets, sns: e.target.value})}
              placeholder="30"
              min="0"
              max="100"
            />
          </div>
          <div>
            <label style={{ display: 'block', marginBottom: '0.5rem', fontWeight: 'bold', fontSize: '0.9rem' }}>
              유튜브 (%)
            </label>
            <input
              type="number"
              style={inputStyle}
              value={budgets.youtube}
              onChange={(e) => setBudgets({...budgets, youtube: e.target.value})}
              placeholder="20"
              min="0"
              max="100"
            />
          </div>
          <div>
            <label style={{ display: 'block', marginBottom: '0.5rem', fontWeight: 'bold', fontSize: '0.9rem' }}>
              디스플레이 (%)
            </label>
            <input
              type="number"
              style={inputStyle}
              value={budgets.display}
              onChange={(e) => setBudgets({...budgets, display: e.target.value})}
              placeholder="10"
              min="0"
              max="100"
            />
          </div>
        </div>

        <div style={{ 
          background: '#667eea', 
          color: '#fff', 
          padding: '0.75rem', 
          borderRadius: '4px', 
          textAlign: 'center',
          fontSize: '1.1rem',
          fontWeight: 'bold',
          marginBottom: '1rem'
        }}>
          합계: {Number(budgets.search || 0) + Number(budgets.sns || 0) + Number(budgets.youtube || 0) + Number(budgets.display || 0)}% / 100%
        </div>

        <div>
          <label style={{ display: 'block', marginBottom: '0.5rem', fontWeight: 'bold', fontSize: '0.9rem' }}>
            📈 예상 전환수 (명) - 각 채널의 예상 전환을 모두 합산
          </label>
          <input
            type="number"
            style={inputStyle}
            value={expectedConversions}
            onChange={(e) => setExpectedConversions(e.target.value)}
            placeholder="예: 238"
          />
          <small style={{ display: 'block', marginTop: '0.5rem', color: '#666', fontSize: '0.85rem' }}>
            힌트: 각 채널에 배분된 금액을 해당 채널의 CAC로 나눈 후 합산
          </small>
        </div>
      </div>

      <button 
        style={{...styles.startButton, width: '100%', padding: '1rem', fontSize: '1.1rem'}} 
        onClick={handleSubmit}
      >
        제출하기
      </button>
    </div>
  );
}

// === 기존 과제들 (사용되지 않음) ===
function ExcelTask({ onComplete }) {
  const [data, setData] = useState({
    clicks: '',
    impressions: '',
    ctr: '',
    cost: ''
  });

  const correctAnswers = {
    clicks: '1250',
    impressions: '50000',
    ctr: '2.5',
    cost: '125000'
  };

  const handleSubmit = () => {
    const isCorrect = 
      data.clicks === correctAnswers.clicks &&
      data.impressions === correctAnswers.impressions &&
      data.ctr === correctAnswers.ctr &&
      data.cost === correctAnswers.cost;
    
    onComplete(isCorrect, data);
  };

  const excelStyle = {
    table: { width: '100%', borderCollapse: 'collapse', marginBottom: '1rem' },
    th: { border: '1px solid #ddd', padding: '0.75rem', backgroundColor: '#f0f0f0', fontWeight: 'bold' },
    td: { border: '1px solid #ddd', padding: '0.75rem' },
    input: { width: '100%', padding: '0.5rem', border: '1px solid #ccc', borderRadius: '4px' }
  };

  return (
    <div>
      <h4>📊 과제 1: 광고 성과 데이터 정리하기</h4>
      <p style={{ color: '#666', marginBottom: '1rem' }}>
        아래 대시보드의 데이터를 보고 엑셀 표에 정확히 입력하세요.
      </p>
      
      <div style={{ background: '#f9f9f9', padding: '1rem', marginBottom: '1rem', borderRadius: '4px' }}>
        <h5>📈 광고 대시보드</h5>
        <p>• 클릭수: 1,250회</p>
        <p>• 노출수: 50,000회</p>
        <p>• 클릭률(CTR): 2.5%</p>
        <p>• 광고비: 125,000원</p>
      </div>

      <table style={excelStyle.table}>
        <thead>
          <tr>
            <th style={excelStyle.th}>항목</th>
            <th style={excelStyle.th}>값</th>
          </tr>
        </thead>
        <tbody>
          <tr>
            <td style={excelStyle.td}>클릭수</td>
            <td style={excelStyle.td}>
              <input
                type="text"
                style={excelStyle.input}
                value={data.clicks}
                onChange={(e) => setData({...data, clicks: e.target.value})}
                placeholder="숫자만 입력 (예: 1250)"
              />
            </td>
          </tr>
          <tr>
            <td style={excelStyle.td}>노출수</td>
            <td style={excelStyle.td}>
              <input
                type="text"
                style={excelStyle.input}
                value={data.impressions}
                onChange={(e) => setData({...data, impressions: e.target.value})}
                placeholder="숫자만 입력"
              />
            </td>
          </tr>
          <tr>
            <td style={excelStyle.td}>클릭률(CTR) %</td>
            <td style={excelStyle.td}>
              <input
                type="text"
                style={excelStyle.input}
                value={data.ctr}
                onChange={(e) => setData({...data, ctr: e.target.value})}
                placeholder="소수점 포함 (예: 2.5)"
              />
            </td>
          </tr>
          <tr>
            <td style={excelStyle.td}>광고비(원)</td>
            <td style={excelStyle.td}>
              <input
                type="text"
                style={excelStyle.input}
                value={data.cost}
                onChange={(e) => setData({...data, cost: e.target.value})}
                placeholder="숫자만 입력"
              />
            </td>
          </tr>
        </tbody>
      </table>
      <button style={{...styles.startButton, width: '100%'}} onClick={handleSubmit}>
        제출하기
      </button>
    </div>
  );
}

// === 과제 2: 메신저 챗봇 과제 ===
function MessengerTask({ onComplete }) {
  const [message, setMessage] = useState('');
  const [chatHistory, setChatHistory] = useState([
    { sender: '박성장 팀장', text: '미리님, 광고 성과 데이터 정리 잘 봤어요!' },
    { sender: '박성장 팀장', text: '이번 주 광고 성과를 간단히 요약해서 보고해주세요.' }
  ]);

  const handleSubmit = () => {
    if (message.trim() === '') {
      alert('메시지를 입력해주세요.');
      return;
    }

    setChatHistory([...chatHistory, { sender: '김미리 사원', text: message }]);

    const isSuccess = 
      (message.includes('클릭') || message.includes('1250') || message.includes('1,250')) &&
      (message.includes('노출') || message.includes('50000') || message.includes('50,000')) &&
      (message.includes('CTR') || message.includes('클릭률') || message.includes('2.5'));
    
    setTimeout(() => {
      if (isSuccess) {
        setChatHistory(prev => [...prev, { sender: '박성장 팀장', text: '완벽해요! 수고했어요 👍' }]);
        setTimeout(() => onComplete(true, message), 1000);
      } else {
        setChatHistory(prev => [...prev, { sender: '박성장 팀장', text: '주요 지표들을 포함해서 다시 작성해주세요.' }]);
      }
    }, 500);
  };

  return (
    <div>
      <h4>💬 과제 2: 팀장님께 성과 보고하기</h4>
      <p style={{ color: '#666', marginBottom: '1rem' }}>
        광고 성과 데이터(클릭수, 노출수, CTR)를 포함하여 보고 메시지를 작성하세요.
      </p>
      
      <div style={{...styles.chatWindow, maxHeight: '300px', overflowY: 'auto'}}>
        {chatHistory.map((chat, idx) => (
          <div key={idx} style={{ 
            marginBottom: '0.75rem', 
            textAlign: chat.sender === '김미리 사원' ? 'right' : 'left' 
          }}>
            <strong style={{ fontSize: '0.9rem', color: '#666' }}>{chat.sender}</strong>
            <div style={{ 
              display: 'inline-block', 
              background: chat.sender === '김미리 사원' ? '#4a90e2' : '#e9ecef',
              color: chat.sender === '김미리 사원' ? '#fff' : '#333',
              padding: '0.5rem 1rem',
              borderRadius: '8px',
              marginTop: '0.25rem',
              maxWidth: '80%'
            }}>
              {chat.text}
            </div>
          </div>
        ))}
      </div>
      
      <textarea
        style={styles.textarea}
        value={message}
        onChange={(e) => setMessage(e.target.value)}
        placeholder="팀장님께 보낼 메시지를 입력하세요... (예: 이번 주 광고 성과는...)"
      />
      <button style={{...styles.startButton, width: '100%'}} onClick={handleSubmit}>
        전송
      </button>
    </div>
  );
}

// === 과제 3: 광고 카피 작성 과제 ===
function CopywritingTask({ onComplete }) {
  const [copies, setCopies] = useState(['', '', '']);

  const handleSubmit = () => {
    const filledCopies = copies.filter(c => c.trim() !== '');
    if (filledCopies.length < 3) {
      alert('3개의 광고 카피를 모두 작성해주세요!');
      return;
    }

    const hasGoodLength = filledCopies.every(c => c.length >= 10 && c.length <= 100);
    if (!hasGoodLength) {
      onComplete(false, copies);
      return;
    }

    onComplete(true, copies);
  };

  const updateCopy = (index, value) => {
    const newCopies = [...copies];
    newCopies[index] = value;
    setCopies(newCopies);
  };

  return (
    <div>
      <h4>✍️ 과제 3: 광고 카피 작성하기</h4>
      <p style={{ color: '#666', marginBottom: '1rem' }}>
        새로운 캠페인을 위한 광고 카피 3가지를 작성하세요. (각 10자 이상)
      </p>
      
      <div style={{ background: '#f9f9f9', padding: '1rem', marginBottom: '1rem', borderRadius: '4px' }}>
        <h5>📋 타겟 정보</h5>
        <p>• 타겟: 20-30대 직장인</p>
        <p>• 상품: 업무 효율 향상 앱</p>
        <p>• 핵심 메시지: 시간 절약, 생산성 향상</p>
      </div>

      {[0, 1, 2].map((idx) => (
        <div key={idx} style={{ marginBottom: '1rem' }}>
          <label style={{ display: 'block', marginBottom: '0.5rem', fontWeight: 'bold' }}>
            광고 카피 {idx + 1}
          </label>
          <input
            type="text"
            style={{ width: '100%', padding: '0.75rem', border: '1px solid #ccc', borderRadius: '4px' }}
            value={copies[idx]}
            onChange={(e) => updateCopy(idx, e.target.value)}
            placeholder={`광고 카피 ${idx + 1}을 입력하세요...`}
            maxLength={100}
          />
          <small style={{ color: '#999' }}>{copies[idx].length}/100자</small>
        </div>
      ))}

      <button style={{...styles.startButton, width: '100%'}} onClick={handleSubmit}>
        제출하기
      </button>
    </div>
  );
}

// === 과제 4: 최종 마케팅 보고서 작성 ===
function FinalReportTask({ onComplete }) {
  const [reportData, setReportData] = useState({
    summary: '',
    currentStatus: '',
    problems: '',
    solutions: '',
    expectedResults: '',
    schedule: ''
  });

  const [showHint, setShowHint] = useState(false);
  const [showAnswer, setShowAnswer] = useState(false);

  const handleSubmit = () => {
    const allFilled = Object.values(reportData).every(value => value.trim() !== '');
    
    if (!allFilled) {
      alert('모든 항목을 작성해주세요!');
      return;
    }

    // 각 항목이 최소 길이를 만족하는지 확인
    const hasGoodLength = reportData.summary.length >= 50 &&
                         reportData.currentStatus.length >= 100 &&
                         reportData.problems.length >= 50 &&
                         reportData.solutions.length >= 100 &&
                         reportData.expectedResults.length >= 50 &&
                         reportData.schedule.length >= 30;

    onComplete(hasGoodLength, reportData);
  };

  const inputStyle = {
    width: '100%',
    padding: '0.75rem',
    border: '2px solid #e0e0e0',
    borderRadius: '6px',
    fontSize: '0.95rem',
    fontFamily: 'inherit',
    marginBottom: '0.5rem',
    transition: 'border-color 0.3s'
  };

  return (
    <div>
      <h4>📊 과제 4: 최종 마케팅 전략 보고서 작성</h4>
      <p style={{ color: '#666', marginBottom: '1.5rem' }}>
        앞서 분석한 데이터를 바탕으로 팀장님께 제출할 최종 보고서를 작성하세요.
      </p>

      {/* 힌트 버튼 */}
      <button
        onClick={() => setShowHint(!showHint)}
        style={{
          padding: '0.6rem 1.2rem',
          backgroundColor: showHint ? '#52c41a' : '#ffa502',
          color: '#fff',
          border: 'none',
          borderRadius: '6px',
          cursor: 'pointer',
          marginBottom: '1rem',
          fontWeight: '600',
          marginRight: '0.5rem'
        }}
      >
        {showHint ? '힌트 숨기기 💡' : '힌트 보기 💡'}
      </button>

      {/* 답안 보기 버튼 */}
      <button
        onClick={() => setShowAnswer(!showAnswer)}
        style={{
          padding: '0.6rem 1.2rem',
          backgroundColor: showAnswer ? '#667eea' : '#95a5a6',
          color: '#fff',
          border: 'none',
          borderRadius: '6px',
          cursor: 'pointer',
          marginBottom: '1rem',
          fontWeight: '600'
        }}
      >
        {showAnswer ? '답안 숨기기 📋' : '답안 보기 📋'}
      </button>

      {/* 힌트 표시 */}
      {showHint && (
        <div style={{
          background: '#fff9e6',
          border: '2px solid #ffa502',
          borderRadius: '8px',
          padding: '1.2rem',
          marginBottom: '1.5rem'
        }}>
          <h5 style={{ color: '#d68000', marginTop: 0 }}>💡 작성 힌트</h5>
          <ul style={{ marginBottom: 0, paddingLeft: '1.5rem', color: '#856404' }}>
            <li>Executive Summary: 핵심 내용을 3-4문장으로 요약하세요</li>
            <li>현황 분석: 앞서 분석한 채널별 성과 데이터를 활용하세요</li>
            <li>문제점: CAC가 높은 채널, 전환율이 낮은 이유 등을 구체적으로</li>
            <li>해결방안: 예산 재분배, 타겟팅 조정, A/B 테스트 등 실행 가능한 전략</li>
            <li>예상 성과: 구체적인 수치 목표 (예: CAC 20% 감소, 전환율 5% 증가)</li>
            <li>일정: 주차별 실행 계획을 명시하세요</li>
          </ul>
        </div>
      )}

      {/* 답안 표시 */}
      {showAnswer && (
        <div style={{
          background: '#f0f4ff',
          border: '2px solid #667eea',
          borderRadius: '8px',
          padding: '1.2rem',
          marginBottom: '1.5rem'
        }}>
          <h5 style={{ color: '#667eea', marginTop: 0 }}>📋 모범 답안 예시</h5>
          
          <div style={{ marginBottom: '1rem' }}>
            <strong>Executive Summary:</strong>
            <p style={{ color: '#555', marginTop: '0.5rem' }}>
              현재 마케팅 캠페인 분석 결과, 검색광고가 가장 높은 ROI를 보이나 디스플레이 광고의 CAC가 평균 대비 40% 높게 나타남. 
              예산을 검색광고와 인스타그램으로 재분배하고, 타겟팅을 25-35세로 집중할 것을 제안함. 
              예상 결과: 3개월 내 CAC 25% 감소, 전환율 4% 달성.
            </p>
          </div>

          <div style={{ marginBottom: '1rem' }}>
            <strong>현황 분석:</strong>
            <p style={{ color: '#555', marginTop: '0.5rem' }}>
              지난 4주간 4개 채널 운영 결과, 총 매출 875만원 달성. 
              검색광고(ROI 3.5배)와 인스타그램(ROI 2.8배)이 우수한 성과를 보인 반면, 
              디스플레이 광고는 높은 노출수에도 불구하고 전환율 1.5%로 저조. 
              평균 CAC는 21,875원으로 목표치 18,000원 대비 21% 높은 상황.
            </p>
          </div>

          <div style={{ marginBottom: '1rem' }}>
            <strong>문제점:</strong>
            <p style={{ color: '#555', marginTop: '0.5rem' }}>
              1) 디스플레이 광고의 타겟팅이 너무 광범위하여 관심도 낮은 유저에게 노출
              2) 페이스북 광고의 소재가 오래되어 피로도 증가
              3) 채널별 예산 배분이 성과와 연동되지 않음
            </p>
          </div>

          <div style={{ marginBottom: '1rem' }}>
            <strong>해결 방안:</strong>
            <p style={{ color: '#555', marginTop: '0.5rem' }}>
              1) 예산 재분배: 검색광고 40% (+10%), 인스타그램 30% (+10%), 페이스북 20% (-5%), 디스플레이 10% (-15%)
              2) 디스플레이 광고 타겟팅을 '관심사 기반'으로 정밀화
              3) 페이스북 소재 A/B 테스트 실시 (주 2회)
              4) 전환 퍼널 분석 강화 및 랜딩페이지 최적화
            </p>
          </div>

          <div style={{ marginBottom: '1rem' }}>
            <strong>예상 성과:</strong>
            <p style={{ color: '#555', marginTop: '0.5rem' }}>
              - 3개월 후 목표: CAC 18,000원 달성 (25% 감소)
              - 전환율 3.5% → 4.5% 개선
              - 월 매출 290만원 → 350만원 증가 (20% 상승)
              - ROI 2.8배 → 3.5배 개선
            </p>
          </div>

          <div>
            <strong>실행 일정:</strong>
            <p style={{ color: '#555', marginTop: '0.5rem' }}>
              1주차: 예산 재분배 및 타겟팅 조정 / 2주차: 신규 소재 제작 및 테스트 / 
              3-4주차: 성과 모니터링 및 최적화 / 5주차: 중간 리포트 / 
              8주차: 최종 성과 분석 및 다음 분기 전략 수립
            </p>
          </div>
        </div>
      )}

      {/* 데이터 참고 섹션 */}
      <div style={{
        background: '#f8f9fa',
        padding: '1rem',
        marginBottom: '1.5rem',
        borderRadius: '6px',
        border: '1px solid #dee2e6'
      }}>
        <h5 style={{ marginTop: 0 }}>📈 참고 데이터 (앞선 과제 결과)</h5>
        <div style={{ fontSize: '0.9rem', color: '#555' }}>
          <p><strong>총 매출:</strong> 8,750,000원</p>
          <p><strong>평균 CAC:</strong> 21,875원</p>
          <p><strong>총 전환수:</strong> 350명</p>
          <p><strong>최고 성과 채널:</strong> 검색광고 (ROI 3.5배)</p>
          <p><strong>최저 성과 채널:</strong> 디스플레이 (전환율 1.5%)</p>
          <p style={{ marginBottom: 0 }}><strong>권장 예산 배분:</strong> 검색 40%, 인스타 30%, 페이스북 20%, 디스플레이 10%</p>
        </div>
      </div>

      {/* 입력 폼 */}
      <div style={{ marginBottom: '1.5rem' }}>
        <label style={{ display: 'block', marginBottom: '0.5rem', fontWeight: '600' }}>
          1. Executive Summary (요약) <span style={{ color: '#999', fontSize: '0.85rem' }}>- 최소 50자</span>
        </label>
        <textarea
          style={{ ...inputStyle, minHeight: '80px', resize: 'vertical' }}
          value={reportData.summary}
          onChange={(e) => setReportData({ ...reportData, summary: e.target.value })}
          placeholder="전체 보고서 내용을 3-4문장으로 요약하세요..."
          onFocus={(e) => e.target.style.borderColor = '#667eea'}
          onBlur={(e) => e.target.style.borderColor = '#e0e0e0'}
        />
        <small style={{ color: '#999' }}>{reportData.summary.length}자</small>
      </div>

      <div style={{ marginBottom: '1.5rem' }}>
        <label style={{ display: 'block', marginBottom: '0.5rem', fontWeight: '600' }}>
          2. 현황 분석 <span style={{ color: '#999', fontSize: '0.85rem' }}>- 최소 100자</span>
        </label>
        <textarea
          style={{ ...inputStyle, minHeight: '100px', resize: 'vertical' }}
          value={reportData.currentStatus}
          onChange={(e) => setReportData({ ...reportData, currentStatus: e.target.value })}
          placeholder="현재 마케팅 성과를 구체적인 수치와 함께 분석하세요..."
          onFocus={(e) => e.target.style.borderColor = '#667eea'}
          onBlur={(e) => e.target.style.borderColor = '#e0e0e0'}
        />
        <small style={{ color: '#999' }}>{reportData.currentStatus.length}자</small>
      </div>

      <div style={{ marginBottom: '1.5rem' }}>
        <label style={{ display: 'block', marginBottom: '0.5rem', fontWeight: '600' }}>
          3. 문제점 파악 <span style={{ color: '#999', fontSize: '0.85rem' }}>- 최소 50자</span>
        </label>
        <textarea
          style={{ ...inputStyle, minHeight: '80px', resize: 'vertical' }}
          value={reportData.problems}
          onChange={(e) => setReportData({ ...reportData, problems: e.target.value })}
          placeholder="현재 마케팅에서 발견된 문제점들을 나열하세요..."
          onFocus={(e) => e.target.style.borderColor = '#667eea'}
          onBlur={(e) => e.target.style.borderColor = '#e0e0e0'}
        />
        <small style={{ color: '#999' }}>{reportData.problems.length}자</small>
      </div>

      <div style={{ marginBottom: '1.5rem' }}>
        <label style={{ display: 'block', marginBottom: '0.5rem', fontWeight: '600' }}>
          4. 해결 방안 제시 <span style={{ color: '#999', fontSize: '0.85rem' }}>- 최소 100자</span>
        </label>
        <textarea
          style={{ ...inputStyle, minHeight: '120px', resize: 'vertical' }}
          value={reportData.solutions}
          onChange={(e) => setReportData({ ...reportData, solutions: e.target.value })}
          placeholder="문제점을 해결하기 위한 구체적인 실행 전략을 제시하세요..."
          onFocus={(e) => e.target.style.borderColor = '#667eea'}
          onBlur={(e) => e.target.style.borderColor = '#e0e0e0'}
        />
        <small style={{ color: '#999' }}>{reportData.solutions.length}자</small>
      </div>

      <div style={{ marginBottom: '1.5rem' }}>
        <label style={{ display: 'block', marginBottom: '0.5rem', fontWeight: '600' }}>
          5. 예상 성과 <span style={{ color: '#999', fontSize: '0.85rem' }}>- 최소 50자</span>
        </label>
        <textarea
          style={{ ...inputStyle, minHeight: '80px', resize: 'vertical' }}
          value={reportData.expectedResults}
          onChange={(e) => setReportData({ ...reportData, expectedResults: e.target.value })}
          placeholder="제안한 방안을 실행했을 때 예상되는 성과를 구체적인 수치로 작성하세요..."
          onFocus={(e) => e.target.style.borderColor = '#667eea'}
          onBlur={(e) => e.target.style.borderColor = '#e0e0e0'}
        />
        <small style={{ color: '#999' }}>{reportData.expectedResults.length}자</small>
      </div>

      <div style={{ marginBottom: '1.5rem' }}>
        <label style={{ display: 'block', marginBottom: '0.5rem', fontWeight: '600' }}>
          6. 실행 일정 <span style={{ color: '#999', fontSize: '0.85rem' }}>- 최소 30자</span>
        </label>
        <textarea
          style={{ ...inputStyle, minHeight: '60px', resize: 'vertical' }}
          value={reportData.schedule}
          onChange={(e) => setReportData({ ...reportData, schedule: e.target.value })}
          placeholder="주차별 또는 월별 실행 일정을 작성하세요..."
          onFocus={(e) => e.target.style.borderColor = '#667eea'}
          onBlur={(e) => e.target.style.borderColor = '#e0e0e0'}
        />
        <small style={{ color: '#999' }}>{reportData.schedule.length}자</small>
      </div>

      <button 
        style={{...styles.startButton, width: '100%'}} 
        onClick={handleSubmit}
      >
        최종 제출하기
      </button>
    </div>
  );
}

// === 과제 4 이전: 문제 분석 및 해결 과제 (선택형) ===
function ProblemSolvingTask({ onComplete }) {
  const [selectedCause, setSelectedCause] = useState('');
  const [selectedSolution, setSelectedSolution] = useState('');

  const handleSubmit = () => {
    if (!selectedCause || !selectedSolution) {
      alert('원인과 해결 방안을 모두 선택해주세요!');
      return;
    }

    const isCorrect = selectedCause === 'targeting' && selectedSolution === 'adjust';
    onComplete(isCorrect, { cause: selectedCause, solution: selectedSolution });
  };

  const radioStyle = {
    container: { marginBottom: '0.5rem', cursor: 'pointer' },
    input: { marginRight: '0.5rem', cursor: 'pointer' },
    label: { cursor: 'pointer' }
  };

  return (
    <div>
      <h4>🔍 과제 4: 광고 성과 하락 원인 분석하기</h4>
      <p style={{ color: '#666', marginBottom: '1rem' }}>
        광고 성과가 급격히 떨어졌습니다. 원인을 분석하고 해결 방안을 제시하세요.
      </p>
      
      <div style={{ background: '#fff3cd', padding: '1rem', marginBottom: '1rem', borderRadius: '4px', border: '1px solid #ffc107' }}>
        <h5 style={{ color: '#856404' }}>⚠️ 상황</h5>
        <p style={{ color: '#856404', margin: 0 }}>
          어제까지 잘 나가던 광고의 클릭률이 오늘 갑자기 50% 떨어졌습니다!
        </p>
      </div>

      <div style={{ background: '#f9f9f9', padding: '1rem', marginBottom: '1.5rem', borderRadius: '4px' }}>
        <h5>📊 데이터 분석</h5>
        <p>• 광고 예산: 변동 없음</p>
        <p>• 광고 소재: 변동 없음</p>
        <p>• 타겟팅 설정: 어제 '25-35세'에서 '18-50세'로 확대</p>
        <p>• 노출 위치: 변동 없음</p>
      </div>

      <div style={{ marginBottom: '1.5rem' }}>
        <h5 style={{ marginBottom: '0.75rem' }}>❓ 문제의 원인은?</h5>
        <div style={radioStyle.container}>
          <label style={radioStyle.label}>
            <input
              type="radio"
              name="cause"
              value="budget"
              checked={selectedCause === 'budget'}
              onChange={(e) => setSelectedCause(e.target.value)}
              style={radioStyle.input}
            />
            광고 예산이 부족함
          </label>
        </div>
        <div style={radioStyle.container}>
          <label style={radioStyle.label}>
            <input
              type="radio"
              name="cause"
              value="creative"
              checked={selectedCause === 'creative'}
              onChange={(e) => setSelectedCause(e.target.value)}
              style={radioStyle.input}
            />
            광고 소재가 매력적이지 않음
          </label>
        </div>
        <div style={radioStyle.container}>
          <label style={radioStyle.label}>
            <input
              type="radio"
              name="cause"
              value="targeting"
              checked={selectedCause === 'targeting'}
              onChange={(e) => setSelectedCause(e.target.value)}
              style={radioStyle.input}
            />
            타겟팅을 너무 넓게 설정하여 관심도가 낮은 사용자에게 노출됨
          </label>
        </div>
        <div style={radioStyle.container}>
          <label style={radioStyle.label}>
            <input
              type="radio"
              name="cause"
              value="timing"
              checked={selectedCause === 'timing'}
              onChange={(e) => setSelectedCause(e.target.value)}
              style={radioStyle.input}
            />
            노출 시간대가 부적절함
          </label>
        </div>
      </div>

      <div style={{ marginBottom: '1.5rem' }}>
        <h5 style={{ marginBottom: '0.75rem' }}>💡 해결 방안은?</h5>
        <div style={radioStyle.container}>
          <label style={radioStyle.label}>
            <input
              type="radio"
              name="solution"
              value="increase"
              checked={selectedSolution === 'increase'}
              onChange={(e) => setSelectedSolution(e.target.value)}
              style={radioStyle.input}
            />
            광고 예산을 늘린다
          </label>
        </div>
        <div style={radioStyle.container}>
          <label style={radioStyle.label}>
            <input
              type="radio"
              name="solution"
              value="change"
              checked={selectedSolution === 'change'}
              onChange={(e) => setSelectedSolution(e.target.value)}
              style={radioStyle.input}
            />
            광고 소재를 완전히 새로 만든다
          </label>
        </div>
        <div style={radioStyle.container}>
          <label style={radioStyle.label}>
            <input
              type="radio"
              name="solution"
              value="adjust"
              checked={selectedSolution === 'adjust'}
              onChange={(e) => setSelectedSolution(e.target.value)}
              style={radioStyle.input}
            />
            타겟팅을 다시 좁혀서 핵심 타겟에게만 노출한다
          </label>
        </div>
        <div style={radioStyle.container}>
          <label style={radioStyle.label}>
            <input
              type="radio"
              name="solution"
              value="stop"
              checked={selectedSolution === 'stop'}
              onChange={(e) => setSelectedSolution(e.target.value)}
              style={radioStyle.input}
            />
            광고를 일시 중지한다
          </label>
        </div>
      </div>

      <button style={{...styles.startButton, width: '100%'}} onClick={handleSubmit}>
        제출하기
      </button>
    </div>
  );
}

function JobCard({ job, setView }) {
  return (
    <div style={styles.card} onClick={() => setView({ page: 'detail', id: job.id })}>
      <div style={styles.cardThumbnail}>썸네일 이미지</div>
      <div style={styles.cardContent}>
        <h3 style={styles.cardTitle}>{job.title}</h3>
        <p style={styles.cardDescription}>{job.description}</p>
      </div>
    </div>
  );
}

// === 체험한 프로그램 페이지 ===
function MyExperiencePage({ setView }) {
  const completedPrograms = [
    { id: 1, title: '그로스 마케터 김민수의 이야기', date: '2025.01.10', score: 85, thumbnail: '📊' }
  ];

  return (
    <div style={{ backgroundColor: '#f9fafb', minHeight: '100vh', paddingTop: '2rem', paddingBottom: '4rem' }}>
      <div style={styles.container}>
        <h1 style={{ fontSize: '2.5rem', fontWeight: '700', margin: '0 0 2rem 0' }}>체험한 프로그램</h1>
        
        {completedPrograms.length > 0 ? (
          <div style={{ display: 'flex', flexDirection: 'column', gap: '1rem' }}>
            {completedPrograms.map(program => (
              <div key={program.id} style={{
                backgroundColor: '#fff',
                padding: '1.5rem',
                borderRadius: '12px',
                border: '1px solid #e8e8e8',
                display: 'flex',
                justifyContent: 'space-between',
                alignItems: 'center'
              }}>
                <div style={{ display: 'flex', gap: '1rem', alignItems: 'center' }}>
                  <div style={{ fontSize: '3rem' }}>{program.thumbnail}</div>
                  <div>
                    <h3 style={{ margin: '0 0 0.5rem 0' }}>{program.title}</h3>
                    <p style={{ margin: 0, color: '#666' }}>체험일: {program.date}</p>
                  </div>
                </div>
                <div style={{ textAlign: 'right' }}>
                  <div style={{ fontSize: '2rem', fontWeight: '700', color: '#667eea' }}>{program.score}점</div>
                  <button style={{ marginTop: '0.5rem', padding: '0.5rem 1rem', backgroundColor: '#667eea', color: '#fff', border: 'none', borderRadius: '6px', cursor: 'pointer' }}>
                    다시보기
                  </button>
                </div>
              </div>
            ))}
          </div>
        ) : (
          <div style={{ textAlign: 'center', padding: '4rem 0', color: '#999' }}>
            <p style={{ fontSize: '1.2rem' }}>아직 체험한 프로그램이 없습니다</p>
            <button 
              onClick={() => setView({ page: 'home' })}
              style={{ marginTop: '1rem', padding: '0.75rem 1.5rem', backgroundColor: '#667eea', color: '#fff', border: 'none', borderRadius: '8px', cursor: 'pointer', fontSize: '1rem' }}
            >
              직무 체험하러 가기
            </button>
          </div>
        )}
      </div>
    </div>
  );
}

// === 나의 직무 성향도 페이지 ===
function AptitudeTestPage({ setView }) {
  // 가상의 수강 데이터 (실제로는 전역 상태나 localStorage에서 가져와야 함)
  const completedCourses = [
    { category: '마케팅', title: '그로스 마케터 김민수 1화', score: 85, date: '2025-01-15' },
    { category: '마케팅', title: '그로스 마케터 김민수 2화', score: 92, date: '2025-01-16' },
    { category: '마케팅', title: '그로스 마케터 김민수 3화', score: 88, date: '2025-01-17' },
    { category: '마케팅', title: '그로스 마케터 김민수 4화', score: 90, date: '2025-01-18' }
  ];

  // 카테고리별 수강 비중 계산
  const categoryStats = completedCourses.reduce((acc, course) => {
    acc[course.category] = (acc[course.category] || 0) + 1;
    return acc;
  }, {});

  const totalCourses = completedCourses.length;
  const categoryData = Object.entries(categoryStats).map(([category, count]) => ({
    category,
    count,
    percentage: ((count / totalCourses) * 100).toFixed(1)
  }));

  // 평균 점수 계산
  const averageScore = completedCourses.length > 0
    ? (completedCourses.reduce((sum, course) => sum + course.score, 0) / completedCourses.length).toFixed(1)
    : 0;

  // 직무 성향 분석 (수강 내용 기반)
  const aptitudeAnalysis = {
    primary: '마케팅',
    traits: [
      { name: '데이터 분석력', score: 88, description: '숫자와 지표를 통해 인사이트를 도출하는 능력이 우수합니다' },
      { name: '전략 수립', score: 85, description: '목표 달성을 위한 체계적인 계획 수립 능력이 뛰어납니다' },
      { name: '커뮤니케이션', score: 90, description: '팀원 및 외부 파트너와의 소통 능력이 탁월합니다' },
      { name: '창의적 사고', score: 82, description: '새로운 아이디어를 제시하고 실행하는 능력이 좋습니다' }
    ],
    recommendations: [
      { job: '퍼포먼스 마케터', match: 95, reason: '데이터 기반 의사결정 능력이 뛰어나며, ROI 중심 사고가 강합니다' },
      { job: '브랜드 매니저', match: 88, reason: '전략적 사고와 창의성을 겸비하여 브랜드 가치 제고에 적합합니다' },
      { job: '프로덕트 매니저', match: 85, reason: '데이터 분석과 전략 수립 능력으로 제품 기획에 강점을 보입니다' }
    ]
  };

  return (
    <div style={{ backgroundColor: '#f9fafb', minHeight: '100vh', paddingTop: '2rem', paddingBottom: '4rem' }}>
      <div style={styles.container}>
        {/* 헤더 */}
        <div style={{ marginBottom: '3rem' }}>
          <h1 style={{ fontSize: '2.5rem', fontWeight: '700', margin: '0 0 0.5rem 0', color: '#1a1a1a' }}>
            🎯 나의 직무 성향도
          </h1>
          <p style={{ fontSize: '1.1rem', color: '#666', margin: 0 }}>
            수강한 내용을 바탕으로 분석한 나의 직무 적성과 성향
          </p>
        </div>

        {completedCourses.length === 0 ? (
          // 수강 이력이 없는 경우
          <div style={{
            backgroundColor: '#fff',
            padding: '4rem',
            borderRadius: '16px',
            textAlign: 'center',
            border: '1px solid #e8e8e8'
          }}>
            <div style={{ fontSize: '4rem', marginBottom: '1.5rem' }}>📚</div>
            <h2 style={{ fontSize: '1.8rem', marginBottom: '1rem', color: '#1a1a1a' }}>아직 수강한 과정이 없어요</h2>
            <p style={{ color: '#666', marginBottom: '2rem', fontSize: '1.1rem' }}>
              직무 체험을 완료하면 나의 성향을 분석해드려요
            </p>
            <button 
              onClick={() => setView({ page: 'home' })}
              style={{
                padding: '1rem 3rem',
                fontSize: '1.1rem',
                backgroundColor: '#667eea',
                color: '#fff',
                border: 'none',
                borderRadius: '12px',
                cursor: 'pointer',
                fontWeight: '600',
                transition: 'all 0.2s'
              }}
              onMouseEnter={(e) => e.target.style.backgroundColor = '#5568d3'}
              onMouseLeave={(e) => e.target.style.backgroundColor = '#667eea'}
            >
              직무 체험하러 가기
            </button>
          </div>
        ) : (
          <>
            {/* 전체 학습 통계 */}
            <div style={{
              display: 'grid',
              gridTemplateColumns: 'repeat(auto-fit, minmax(200px, 1fr))',
              gap: '1.5rem',
              marginBottom: '3rem'
            }}>
              <div style={{
                backgroundColor: '#fff',
                padding: '2rem',
                borderRadius: '12px',
                border: '1px solid #e8e8e8',
                textAlign: 'center'
              }}>
                <div style={{ fontSize: '2.5rem', marginBottom: '0.5rem' }}>📊</div>
                <div style={{ fontSize: '2rem', fontWeight: '700', color: '#667eea', marginBottom: '0.25rem' }}>
                  {totalCourses}개
                </div>
                <div style={{ fontSize: '0.95rem', color: '#666' }}>수강한 과정</div>
              </div>
              
              <div style={{
                backgroundColor: '#fff',
                padding: '2rem',
                borderRadius: '12px',
                border: '1px solid #e8e8e8',
                textAlign: 'center'
              }}>
                <div style={{ fontSize: '2.5rem', marginBottom: '0.5rem' }}>⭐</div>
                <div style={{ fontSize: '2rem', fontWeight: '700', color: '#52c41a', marginBottom: '0.25rem' }}>
                  {averageScore}점
                </div>
                <div style={{ fontSize: '0.95rem', color: '#666' }}>평균 점수</div>
              </div>
              
              <div style={{
                backgroundColor: '#fff',
                padding: '2rem',
                borderRadius: '12px',
                border: '1px solid #e8e8e8',
                textAlign: 'center'
              }}>
                <div style={{ fontSize: '2.5rem', marginBottom: '0.5rem' }}>🎯</div>
                <div style={{ fontSize: '2rem', fontWeight: '700', color: '#fa8c16', marginBottom: '0.25rem' }}>
                  {aptitudeAnalysis.primary}
                </div>
                <div style={{ fontSize: '0.95rem', color: '#666' }}>주요 관심 분야</div>
              </div>
            </div>

            {/* 카테고리별 수강 비중 */}
            <section style={{ marginBottom: '3rem' }}>
              <h2 style={{ fontSize: '1.8rem', fontWeight: '700', margin: '0 0 1.5rem 0', color: '#1a1a1a' }}>
                📈 학습 분야 분포
              </h2>
              <div style={{
                backgroundColor: '#fff',
                padding: '2rem',
                borderRadius: '12px',
                border: '1px solid #e8e8e8'
              }}>
                {categoryData.map((data, idx) => (
                  <div key={idx} style={{ marginBottom: idx < categoryData.length - 1 ? '1.5rem' : 0 }}>
                    <div style={{
                      display: 'flex',
                      justifyContent: 'space-between',
                      alignItems: 'center',
                      marginBottom: '0.75rem'
                    }}>
                      <span style={{ fontSize: '1.1rem', fontWeight: '600', color: '#1a1a1a' }}>
                        {data.category}
                      </span>
                      <span style={{ fontSize: '1.1rem', fontWeight: '700', color: '#667eea' }}>
                        {data.percentage}%
                      </span>
                    </div>
                    <div style={{
                      width: '100%',
                      height: '12px',
                      backgroundColor: '#f0f0f0',
                      borderRadius: '6px',
                      overflow: 'hidden'
                    }}>
                      <div style={{
                        width: `${data.percentage}%`,
                        height: '100%',
                        backgroundColor: '#667eea',
                        borderRadius: '6px',
                        transition: 'width 0.5s ease'
                      }} />
                    </div>
                    <div style={{ fontSize: '0.9rem', color: '#999', marginTop: '0.5rem' }}>
                      {data.count}개 과정 완료
                    </div>
                  </div>
                ))}
              </div>
            </section>

            {/* 직무 역량 분석 */}
            <section style={{ marginBottom: '3rem' }}>
              <h2 style={{ fontSize: '1.8rem', fontWeight: '700', margin: '0 0 1.5rem 0', color: '#1a1a1a' }}>
                💪 직무 역량 분석
              </h2>
              <div style={{
                display: 'grid',
                gridTemplateColumns: 'repeat(auto-fit, minmax(280px, 1fr))',
                gap: '1.5rem'
              }}>
                {aptitudeAnalysis.traits.map((trait, idx) => (
                  <div key={idx} style={{
                    backgroundColor: '#fff',
                    padding: '1.5rem',
                    borderRadius: '12px',
                    border: '1px solid #e8e8e8'
                  }}>
                    <div style={{
                      display: 'flex',
                      justifyContent: 'space-between',
                      alignItems: 'center',
                      marginBottom: '1rem'
                    }}>
                      <h3 style={{ fontSize: '1.1rem', fontWeight: '600', margin: 0, color: '#1a1a1a' }}>
                        {trait.name}
                      </h3>
                      <span style={{
                        fontSize: '1.3rem',
                        fontWeight: '700',
                        color: trait.score >= 85 ? '#52c41a' : trait.score >= 70 ? '#667eea' : '#fa8c16'
                      }}>
                        {trait.score}점
                      </span>
                    </div>
                    <div style={{
                      width: '100%',
                      height: '8px',
                      backgroundColor: '#f0f0f0',
                      borderRadius: '4px',
                      overflow: 'hidden',
                      marginBottom: '0.75rem'
                    }}>
                      <div style={{
                        width: `${trait.score}%`,
                        height: '100%',
                        backgroundColor: trait.score >= 85 ? '#52c41a' : trait.score >= 70 ? '#667eea' : '#fa8c16',
                        borderRadius: '4px',
                        transition: 'width 0.5s ease'
                      }} />
                    </div>
                    <p style={{ fontSize: '0.9rem', color: '#666', margin: 0, lineHeight: 1.5 }}>
                      {trait.description}
                    </p>
                  </div>
                ))}
              </div>
            </section>

            {/* 추천 직무 */}
            <section>
              <h2 style={{ fontSize: '1.8rem', fontWeight: '700', margin: '0 0 1.5rem 0', color: '#1a1a1a' }}>
                🎯 추천 직무
              </h2>
              <div style={{
                display: 'flex',
                flexDirection: 'column',
                gap: '1rem'
              }}>
                {aptitudeAnalysis.recommendations.map((rec, idx) => (
                  <div key={idx} style={{
                    backgroundColor: '#fff',
                    padding: '1.5rem',
                    borderRadius: '12px',
                    border: '1px solid #e8e8e8',
                    display: 'flex',
                    alignItems: 'center',
                    gap: '1.5rem',
                    transition: 'all 0.3s'
                  }}
                  onMouseEnter={(e) => {
                    e.currentTarget.style.borderColor = '#667eea';
                    e.currentTarget.style.boxShadow = '0 4px 12px rgba(102, 126, 234, 0.15)';
                  }}
                  onMouseLeave={(e) => {
                    e.currentTarget.style.borderColor = '#e8e8e8';
                    e.currentTarget.style.boxShadow = 'none';
                  }}
                  >
                    <div style={{
                      minWidth: '60px',
                      width: '60px',
                      height: '60px',
                      borderRadius: '50%',
                      backgroundColor: idx === 0 ? '#fff7e6' : idx === 1 ? '#e6f7ff' : '#f6ffed',
                      display: 'flex',
                      alignItems: 'center',
                      justifyContent: 'center',
                      fontSize: '1.5rem',
                      fontWeight: '700',
                      color: idx === 0 ? '#fa8c16' : idx === 1 ? '#667eea' : '#52c41a'
                    }}>
                      #{idx + 1}
                    </div>
                    <div style={{ flex: 1 }}>
                      <h3 style={{ fontSize: '1.2rem', fontWeight: '600', margin: '0 0 0.5rem 0', color: '#1a1a1a' }}>
                        {rec.job}
                      </h3>
                      <p style={{ fontSize: '0.95rem', color: '#666', margin: 0, lineHeight: 1.5 }}>
                        {rec.reason}
                      </p>
                    </div>
                    <div style={{
                      minWidth: '80px',
                      textAlign: 'center'
                    }}>
                      <div style={{
                        fontSize: '1.8rem',
                        fontWeight: '700',
                        color: '#667eea',
                        marginBottom: '0.25rem'
                      }}>
                        {rec.match}%
                      </div>
                      <div style={{ fontSize: '0.85rem', color: '#999' }}>
                        적합도
                      </div>
                    </div>
                  </div>
                ))}
              </div>

              <div style={{
                marginTop: '2rem',
                padding: '1.5rem',
                backgroundColor: '#f8f9ff',
                borderRadius: '12px',
                border: '1px solid #d9e3ff'
              }}>
                <div style={{ display: 'flex', alignItems: 'center', gap: '0.75rem', marginBottom: '0.75rem' }}>
                  <span style={{ fontSize: '1.5rem' }}>💡</span>
                  <h4 style={{ fontSize: '1.1rem', fontWeight: '600', margin: 0, color: '#1a1a1a' }}>
                    더 정확한 분석을 원하시나요?
                  </h4>
                </div>
                <p style={{ fontSize: '0.95rem', color: '#666', margin: '0 0 1rem 0', lineHeight: 1.6 }}>
                  더 많은 직무를 체험하고 다양한 과제를 완료하면 보다 정확한 성향 분석 결과를 받을 수 있습니다.
                </p>
                <button
                  onClick={() => setView({ page: 'home' })}
                  style={{
                    padding: '0.75rem 1.5rem',
                    backgroundColor: '#667eea',
                    color: '#fff',
                    border: 'none',
                    borderRadius: '8px',
                    fontSize: '0.95rem',
                    fontWeight: '600',
                    cursor: 'pointer',
                    transition: 'all 0.2s'
                  }}
                  onMouseEnter={(e) => e.target.style.backgroundColor = '#5568d3'}
                  onMouseLeave={(e) => e.target.style.backgroundColor = '#667eea'}
                >
                  더 많은 직무 체험하기 →
                </button>
              </div>
            </section>
          </>
        )}
      </div>
    </div>
  );
}

// === 인기 있는 직무 페이지 ===
function PopularJobsPage({ setView }) {
  const popularJobs = [
    { id: 1, title: '그로스 마케터', rating: 9.8, views: '12.5K', thumbnail: '📊' },
    { id: 101, title: '프론트엔드 개발자', rating: 9.5, views: '10.2K', thumbnail: '💻' },
    { id: 201, title: 'UI/UX 디자이너', rating: 9.3, views: '8.7K', thumbnail: '🎨' }
  ];

  return (
    <div style={{ backgroundColor: '#f9fafb', minHeight: '100vh', paddingTop: '2rem', paddingBottom: '4rem' }}>
      <div style={styles.container}>
        <h1 style={{ fontSize: '2.5rem', fontWeight: '700', margin: '0 0 1rem 0' }}>🔥 인기 있는 직무</h1>
        <p style={{ fontSize: '1.1rem', color: '#666', marginBottom: '3rem' }}>
          많은 사람들이 체험하고 있는 인기 직무를 확인하세요
        </p>
        
        <div style={{
          display: 'grid',
          gridTemplateColumns: 'repeat(auto-fill, minmax(300px, 1fr))',
          gap: '1.5rem'
        }}>
          {popularJobs.map(job => (
            <div key={job.id} style={{
              backgroundColor: '#fff',
              padding: '2rem',
              borderRadius: '12px',
              border: '1px solid #e8e8e8',
              textAlign: 'center',
              cursor: 'pointer',
              transition: 'all 0.3s'
            }}
            onMouseEnter={(e) => {
              e.currentTarget.style.transform = 'translateY(-8px)';
              e.currentTarget.style.boxShadow = '0 12px 24px rgba(102, 126, 234, 0.2)';
            }}
            onMouseLeave={(e) => {
              e.currentTarget.style.transform = 'translateY(0)';
              e.currentTarget.style.boxShadow = 'none';
            }}
            onClick={() => setView({ page: 'episodes', jobId: job.id, jobTitle: job.title })}
            >
              <div style={{ fontSize: '4rem', marginBottom: '1rem' }}>{job.thumbnail}</div>
              <h3 style={{ fontSize: '1.3rem', marginBottom: '0.5rem' }}>{job.title}</h3>
              <div style={{ display: 'flex', justifyContent: 'center', gap: '1rem', color: '#666' }}>
                <span>⭐ {job.rating}</span>
                <span>👁️ {job.views}</span>
              </div>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
}

// === 구독 및 충전하기 페이지 ===
function SubscriptionPage({ setView }) {
  const [selectedPlan, setSelectedPlan] = useState(null);
  const [chargeAmount, setChargeAmount] = useState('');

  const subscriptionPlans = [
    {
      id: 'premium',
      name: '프리미엄 플랜',
      price: 21900,
      period: '월',
      features: [
        '모든 직무 무제한 체험',
        '상세 과제 피드백',
        '커뮤니티 프리미엄 배지',
        '신규 콘텐츠 우선 이용',
        '학습 분석 리포트 제공'
      ],
      badge: '🏆 인기',
      color: '#52c41a'
    },
    {
      id: 'enterprise',
      name: '기업 플랜',
      price: 0,
      period: '문의',
      features: [
        '팀 단위 무제한 이용',
        '맞춤형 콘텐츠 제작',
        '전담 매니저 배정',
        '학습 데이터 분석'
      ],
      badge: '🏢 기업',
      color: '#fa8c16'
    }
  ];

  const chargeOptions = [
    { amount: 10000, bonus: 0, label: '₩10,000' },
    { amount: 30000, bonus: 3000, label: '₩30,000 (+₩3,000 보너스)' },
    { amount: 50000, bonus: 7000, label: '₩50,000 (+₩7,000 보너스)' },
    { amount: 100000, bonus: 20000, label: '₩100,000 (+₩20,000 보너스)' }
  ];

  const handleSubscribe = (planId) => {
    const plan = subscriptionPlans.find(p => p.id === planId);
    if (plan.id === 'enterprise') {
      alert('기업 플랜은 별도 문의가 필요합니다.\n이메일: enterprise@miriwork.com');
    } else {
      alert(`${plan.name} 구독이 시작되었습니다!\n월 ₩${plan.price.toLocaleString()} 결제됩니다.`);
      setView({ page: 'home' });
    }
  };

  const handleCharge = () => {
    const amount = parseInt(chargeAmount);
    if (!amount || amount < 1000) {
      alert('최소 충전 금액은 ₩1,000 입니다.');
      return;
    }
    alert(`₩${amount.toLocaleString()} 충전이 완료되었습니다!`);
    setChargeAmount('');
  };

  return (
    <div style={{ backgroundColor: '#f9fafb', minHeight: '100vh', paddingTop: '2rem', paddingBottom: '4rem' }}>
      <div style={styles.container}>
        {/* 헤더 */}
        <div style={{ marginBottom: '3rem' }}>
          <h1 style={{ fontSize: '2.5rem', fontWeight: '700', margin: '0 0 0.5rem 0', color: '#1a1a1a' }}>
            💎 구독 및 충전하기
          </h1>
          <p style={{ fontSize: '1.1rem', color: '#666', margin: 0 }}>
            원하는 플랜을 선택하거나 포인트를 충전하세요
          </p>
        </div>

        {/* 구독 플랜 섹션 */}
        <section style={{ marginBottom: '4rem' }}>
          <h2 style={{ fontSize: '1.8rem', fontWeight: '700', margin: '0 0 1.5rem 0', color: '#1a1a1a' }}>
            📋 구독 플랜
          </h2>
          <div style={{
            display: 'grid',
            gridTemplateColumns: 'repeat(auto-fit, minmax(300px, 1fr))',
            gap: '1.5rem'
          }}>
            {subscriptionPlans.map(plan => (
              <div
                key={plan.id}
                style={{
                  backgroundColor: '#fff',
                  borderRadius: '16px',
                  padding: '2rem',
                  border: selectedPlan === plan.id ? `3px solid ${plan.color}` : '1px solid #e8e8e8',
                  position: 'relative',
                  transition: 'all 0.3s ease',
                  cursor: 'pointer',
                  boxShadow: selectedPlan === plan.id ? `0 8px 20px ${plan.color}40` : '0 2px 8px rgba(0,0,0,0.04)',
                  display: 'flex',
                  flexDirection: 'column',
                  minHeight: '400px'
                }}
                onClick={() => setSelectedPlan(plan.id)}
                onMouseEnter={(e) => {
                  if (selectedPlan !== plan.id) {
                    e.currentTarget.style.transform = 'translateY(-4px)';
                    e.currentTarget.style.boxShadow = '0 8px 20px rgba(0,0,0,0.1)';
                  }
                }}
                onMouseLeave={(e) => {
                  if (selectedPlan !== plan.id) {
                    e.currentTarget.style.transform = 'translateY(0)';
                    e.currentTarget.style.boxShadow = '0 2px 8px rgba(0,0,0,0.04)';
                  }
                }}
              >
                {plan.badge && (
                  <div style={{
                    position: 'absolute',
                    top: '-12px',
                    right: '20px',
                    backgroundColor: plan.color,
                    color: '#fff',
                    padding: '6px 14px',
                    borderRadius: '20px',
                    fontSize: '0.85rem',
                    fontWeight: '600',
                    boxShadow: '0 4px 12px rgba(0,0,0,0.15)'
                  }}>
                    {plan.badge}
                  </div>
                )}

                <h3 style={{
                  fontSize: '1.5rem',
                  fontWeight: '700',
                  margin: '0 0 0.5rem 0',
                  color: plan.color
                }}>
                  {plan.name}
                </h3>

                {plan.id !== 'enterprise' && (
                  <div style={{ marginBottom: '1.5rem' }}>
                    <span style={{ fontSize: '2.5rem', fontWeight: '700', color: '#1a1a1a' }}>
                      ₩{plan.price.toLocaleString()}
                    </span>
                    <span style={{ fontSize: '1.1rem', color: '#999', marginLeft: '0.5rem' }}>
                      / {plan.period}
                    </span>
                  </div>
                )}

                <ul style={{
                  listStyle: 'none',
                  padding: 0,
                  margin: '0 0 auto 0',
                  flex: '1'
                }}>
                  {plan.features.map((feature, idx) => (
                    <li key={idx} style={{
                      padding: '0.75rem 0',
                      borderBottom: idx < plan.features.length - 1 ? '1px solid #f0f0f0' : 'none',
                      color: '#555',
                      fontSize: '0.95rem',
                      display: 'flex',
                      alignItems: 'center',
                      gap: '0.5rem'
                    }}>
                      <span style={{ color: plan.color }}>✓</span> {feature}
                    </li>
                  ))}
                </ul>

                <button
                  onClick={(e) => {
                    e.stopPropagation();
                    handleSubscribe(plan.id);
                  }}
                  style={{
                    width: '100%',
                    padding: '0.9rem',
                    backgroundColor: selectedPlan === plan.id ? plan.color : '#f5f5f5',
                    color: selectedPlan === plan.id ? '#fff' : '#666',
                    border: 'none',
                    borderRadius: '8px',
                    fontSize: '1rem',
                    fontWeight: '600',
                    cursor: 'pointer',
                    transition: 'all 0.2s',
                    marginTop: '1.5rem'
                  }}
                  onMouseEnter={(e) => {
                    e.target.style.backgroundColor = plan.color;
                    e.target.style.color = '#fff';
                  }}
                  onMouseLeave={(e) => {
                    if (selectedPlan !== plan.id) {
                      e.target.style.backgroundColor = '#f5f5f5';
                      e.target.style.color = '#666';
                    }
                  }}
                >
                  {plan.id === 'enterprise' ? '문의하기' : '구독하기'}
                </button>
              </div>
            ))}
          </div>
        </section>

        {/* 포인트 충전 섹션 */}
        <section>
          <h2 style={{ fontSize: '1.8rem', fontWeight: '700', margin: '0 0 1.5rem 0', color: '#1a1a1a' }}>
            💰 포인트 충전하기
          </h2>
          
          <div style={{
            backgroundColor: '#fff',
            borderRadius: '16px',
            padding: '2rem',
            border: '1px solid #e8e8e8'
          }}>
            <div style={{ marginBottom: '1.5rem' }}>
              <h3 style={{ fontSize: '1.2rem', fontWeight: '600', margin: '0 0 1rem 0', color: '#1a1a1a' }}>
                현재 보유 포인트
              </h3>
              <div style={{
                fontSize: '2.5rem',
                fontWeight: '700',
                color: '#667eea',
                marginBottom: '0.5rem'
              }}>
                ₩0
              </div>
              <p style={{ fontSize: '0.9rem', color: '#999', margin: 0 }}>
                포인트로 개별 에피소드를 구매할 수 있습니다
              </p>
            </div>

            <div style={{ marginBottom: '1.5rem' }}>
              <h4 style={{ fontSize: '1rem', fontWeight: '600', margin: '0 0 1rem 0', color: '#1a1a1a' }}>
                빠른 충전
              </h4>
              <div style={{
                display: 'grid',
                gridTemplateColumns: 'repeat(auto-fit, minmax(200px, 1fr))',
                gap: '1rem'
              }}>
                {chargeOptions.map((option, idx) => (
                  <button
                    key={idx}
                    onClick={() => {
                      alert(`₩${option.amount.toLocaleString()} ${option.bonus > 0 ? `(+₩${option.bonus.toLocaleString()} 보너스)` : ''} 충전이 완료되었습니다!`);
                    }}
                    style={{
                      padding: '1rem',
                      backgroundColor: '#f9f9f9',
                      border: '2px solid #e8e8e8',
                      borderRadius: '12px',
                      cursor: 'pointer',
                      transition: 'all 0.2s',
                      textAlign: 'center'
                    }}
                    onMouseEnter={(e) => {
                      e.target.style.borderColor = '#667eea';
                      e.target.style.backgroundColor = '#f8f9ff';
                    }}
                    onMouseLeave={(e) => {
                      e.target.style.borderColor = '#e8e8e8';
                      e.target.style.backgroundColor = '#f9f9f9';
                    }}
                  >
                    <div style={{ fontSize: '1.1rem', fontWeight: '600', color: '#1a1a1a', marginBottom: '0.25rem' }}>
                      {option.label}
                    </div>
                    {option.bonus > 0 && (
                      <div style={{ fontSize: '0.85rem', color: '#52c41a', fontWeight: '600' }}>
                        🎁 보너스!
                      </div>
                    )}
                  </button>
                ))}
              </div>
            </div>

            <div style={{
              borderTop: '1px solid #f0f0f0',
              paddingTop: '1.5rem'
            }}>
              <h4 style={{ fontSize: '1rem', fontWeight: '600', margin: '0 0 1rem 0', color: '#1a1a1a' }}>
                직접 입력
              </h4>
              <div style={{ display: 'flex', gap: '1rem' }}>
                <input
                  type="number"
                  value={chargeAmount}
                  onChange={(e) => setChargeAmount(e.target.value)}
                  placeholder="충전할 금액 입력 (최소 ₩1,000)"
                  style={{
                    flex: 1,
                    padding: '0.9rem',
                    border: '2px solid #e0e0e0',
                    borderRadius: '8px',
                    fontSize: '1rem'
                  }}
                />
                <button
                  onClick={handleCharge}
                  style={{
                    padding: '0.9rem 2rem',
                    backgroundColor: '#667eea',
                    color: '#fff',
                    border: 'none',
                    borderRadius: '8px',
                    fontSize: '1rem',
                    fontWeight: '600',
                    cursor: 'pointer',
                    transition: 'all 0.2s',
                    whiteSpace: 'nowrap'
                  }}
                  onMouseEnter={(e) => e.target.style.backgroundColor = '#5568d3'}
                  onMouseLeave={(e) => e.target.style.backgroundColor = '#667eea'}
                >
                  충전하기
                </button>
              </div>
            </div>

            <div style={{
              marginTop: '1.5rem',
              padding: '1rem',
              backgroundColor: '#f8f9fa',
              borderRadius: '8px',
              fontSize: '0.9rem',
              color: '#666'
            }}>
              <div style={{ fontWeight: '600', marginBottom: '0.5rem', color: '#1a1a1a' }}>💡 포인트 사용 안내</div>
              <ul style={{ margin: '0', paddingLeft: '1.2rem' }}>
                <li>에피소드 패키지: ₩7,000</li>
                <li>포인트 유효기간: 충전일로부터 1년</li>
              </ul>
            </div>
          </div>
        </section>
      </div>
    </div>
  );
}

function ExperiencePage({ setView, episodeId = 1 }) {
  const [completedTasks, setCompletedTasks] = useState({
    task1: false,
    task2: false,
    task3: false,
    task4: false
  });

  const [taskResults, setTaskResults] = useState({
    task1: { correct: false, userAnswer: '' },
    task2: { correct: false, userAnswer: '' },
    task3: { correct: false, userAnswer: '' },
    task4: { correct: false, userAnswer: '' }
  });

  const [showReport, setShowReport] = useState(false);

  // 에피소드에 따라 웹툰 컷 선택
  const webtoonCuts = episodeId === 2 ? webtoonCutsEpisode2 
                     : episodeId === 3 ? webtoonCutsEpisode3
                     : episodeId === 4 ? webtoonCutsEpisode4
                     : webtoonCutsEpisode1;
  
  // 에피소드 제목
  const episodeTitle = episodeId === 1 ? '신입 마케터의 첫 데이터 분석'
                      : episodeId === 2 ? '마케팅 캠페인 실전 투입'
                      : episodeId === 3 ? 'A/B 테스트로 성과 2배 달성'
                      : episodeId === 4 ? '팀 리더로 성장하는 법'
                      : '';

  const handleTaskComplete = (taskNum, success, userAnswer = '') => {
    const taskKey = `task${taskNum}`;
    console.log('Task completed:', taskKey, 'Success:', success); // 디버깅용
    
    if (success) {
      alert("과제 성공! 계속 스크롤하여 다음 스토리를 확인하세요.");
      setCompletedTasks(prev => {
        const updated = { ...prev, [taskKey]: true };
        console.log('Updated completedTasks:', updated); // 디버깅용
        return updated;
      });
      setTaskResults(prev => ({
        ...prev,
        [taskKey]: { correct: true, userAnswer }
      }));
    } else {
      alert("과제 실패! 다시 시도해보세요.");
      setTaskResults(prev => ({
        ...prev,
        [taskKey]: { correct: false, userAnswer }
      }));
    }
  };

  // 현재 에피소드의 실제 과제 개수 계산
  const taskCutsCount = webtoonCuts.filter(cut => cut.hasTask || cut.task).length;
  
  // 실제 완료된 과제 개수 계산
  const completedTasksCount = Object.entries(completedTasks).filter(([, value]) => value === true).length;
  
  const allTasksCompleted = completedTasksCount >= taskCutsCount && taskCutsCount > 0;
  
  console.log('Task counts - Total:', taskCutsCount, 'Completed:', completedTasksCount, 'All completed:', allTasksCompleted); // 디버깅용

  // 리포트 화면 보기
  if (showReport) {
    return <ResultReport taskResults={taskResults} episodeId={episodeId} setView={setView} />;
  }

  return (
    <div style={styles.experienceContainer}>
      {/* 에피소드 헤더 */}
      <div style={{ 
        textAlign: 'center', 
        padding: '2rem 1rem',
        borderBottom: '2px solid #e0e0e0',
        marginBottom: '2rem'
      }}>
        <h2 style={{ fontSize: '1.8rem', fontWeight: '700', margin: '0 0 0.5rem 0' }}>
          {episodeId}화 - 그로스 마케터 김민수
        </h2>
        <p style={{ color: '#666', margin: '0 0 1.5rem 0' }}>
          {episodeTitle}
        </p>
        
        {/* 에피소드 네비게이션 버튼 */}
        <div style={{ display: 'flex', gap: '0.75rem', justifyContent: 'center', flexWrap: 'wrap' }}>
          {episodeId > 1 && (
            <button
              onClick={() => setView({ page: 'experience', id: 1, episodeId: episodeId - 1 })}
              style={{
                padding: '0.6rem 1.2rem',
                backgroundColor: '#fff',
                color: '#667eea',
                border: '2px solid #667eea',
                borderRadius: '8px',
                fontSize: '0.9rem',
                fontWeight: '600',
                cursor: 'pointer',
                transition: 'all 0.2s ease'
              }}
              onMouseEnter={(e) => {
                e.target.style.backgroundColor = '#667eea';
                e.target.style.color = '#fff';
              }}
              onMouseLeave={(e) => {
                e.target.style.backgroundColor = '#fff';
                e.target.style.color = '#667eea';
              }}
            >
              ← 이전 화 ({episodeId - 1}화)
            </button>
          )}
          
          <button
            onClick={() => setView({ page: 'episodes', jobId: 1, jobTitle: '그로스 마케터 김민수' })}
            style={{
              padding: '0.6rem 1.2rem',
              backgroundColor: '#fff',
              color: '#667eea',
              border: '2px solid #667eea',
              borderRadius: '8px',
              fontSize: '0.9rem',
              fontWeight: '600',
              cursor: 'pointer',
              transition: 'all 0.2s ease'
            }}
            onMouseEnter={(e) => {
              e.target.style.backgroundColor = '#667eea';
              e.target.style.color = '#fff';
            }}
            onMouseLeave={(e) => {
              e.target.style.backgroundColor = '#fff';
              e.target.style.color = '#667eea';
            }}
          >
            📋 에피소드 목록
          </button>
          
          {episodeId < 4 && (
            <button
              onClick={() => setView({ page: 'experience', id: 1, episodeId: episodeId + 1 })}
              style={{
                padding: '0.6rem 1.2rem',
                backgroundColor: '#fff',
                color: '#667eea',
                border: '2px solid #667eea',
                borderRadius: '8px',
                fontSize: '0.9rem',
                fontWeight: '600',
                cursor: 'pointer',
                transition: 'all 0.2s ease'
              }}
              onMouseEnter={(e) => {
                e.target.style.backgroundColor = '#667eea';
                e.target.style.color = '#fff';
              }}
              onMouseLeave={(e) => {
                e.target.style.backgroundColor = '#fff';
                e.target.style.color = '#667eea';
              }}
            >
              다음 화 ({episodeId + 1}화) →
            </button>
          )}
        </div>
      </div>
      
      <div style={styles.webtoonViewer}>
        {webtoonCuts.map((cut, index) => (
          <React.Fragment key={index}>
            {/* 웹툰 컷 (위) - 항상 표시 */}
            <div style={{ 
              display: 'flex',
              justifyContent: 'center',
              marginBottom: '2rem'
            }}>
              <div style={{ maxWidth: '800px', width: '100%' }}>
                <WebtoonCut cutData={cut} />
              </div>
            </div>
            
              {/* 과제 모듈 (아래) */}
            {/* 1화 방식 (hasTask, taskNumber 사용) */}
            {cut.hasTask && (
              <div style={{ 
                display: 'flex',
                justifyContent: 'center',
                marginBottom: '3rem'
              }}>
                {!completedTasks[`task${cut.taskNumber}`] ? (
                <div style={{ 
                  maxWidth: '800px',
                  width: '100%',
                  ...styles.taskModule
                }}>
                {cut.taskNumber === 1 && (
                    <MetricsAnalysisTask onComplete={(success, answer) => {
                      handleTaskComplete(1, success, answer);
                  }} />
                )}
                
                {cut.taskNumber === 2 && completedTasks.task1 && (
                    <TargetKPITask onComplete={(success, answer) => {
                      handleTaskComplete(2, success, answer);
                  }} />
                )}
                
                {cut.taskNumber === 3 && completedTasks.task2 && (
                    <ChannelSelectionTask onComplete={(success, answer) => {
                      handleTaskComplete(3, success, answer);
                  }} />
                )}
                
                {cut.taskNumber === 4 && completedTasks.task3 && (
                    <FinalReportTask onComplete={(success, answer) => {
                      handleTaskComplete(4, success, answer);
                  }} />
                )}
                
                {/* 미공개 과제 표시 */}
                {cut.taskNumber === 2 && !completedTasks.task1 && (
                  <div style={{ textAlign: 'center', padding: '3rem', color: '#999' }}>
                    <div style={{ fontSize: '3rem', marginBottom: '1rem' }}>🔒</div>
                    <h3>공개 전 LV2 과제</h3>
                    <p>이전 과제를 완료하면 열립니다</p>
                  </div>
                )}
                
                {cut.taskNumber === 3 && !completedTasks.task2 && (
                  <div style={{ textAlign: 'center', padding: '3rem', color: '#999' }}>
                    <div style={{ fontSize: '3rem', marginBottom: '1rem' }}>🔒</div>
                    <h3>공개 전 LV3 과제</h3>
                    <p>이전 과제를 완료하면 열립니다</p>
                  </div>
                )}
                
                {cut.taskNumber === 4 && !completedTasks.task3 && (
                  <div style={{ textAlign: 'center', padding: '3rem', color: '#999' }}>
                    <div style={{ fontSize: '3rem', marginBottom: '1rem' }}>🔒</div>
                    <h3>공개 전 LV4 과제</h3>
                    <p>이전 과제를 완료하면 열립니다</p>
                  </div>
                )}
              </div>
                ) : null}
              </div>
            )}
            
            {/* 2화+ 방식 (cut.task 객체 사용) */}
            {!cut.hasTask && cut.task && (
              <div style={{ 
                display: 'flex',
                justifyContent: 'center',
                marginBottom: '3rem'
              }}>
                {/* 첫 번째 과제가 있는 컷의 인덱스 찾기 */}
                {(() => {
                  // 현재 화에서 task가 있는 컷들의 인덱스 찾기
                  const taskCutIndices = webtoonCuts
                    .map((c, i) => c.task ? i : -1)
                    .filter(i => i !== -1);
                  
                  const currentTaskIndex = taskCutIndices.indexOf(index);
                  const isFirstTask = currentTaskIndex === 0;
                  const previousTaskCompleted = currentTaskIndex > 0 && 
                    completedTasks[`task${taskCutIndices[currentTaskIndex - 1] + 1}`];
                  
                  // 첫 번째 과제이거나 이전 과제가 완료된 경우에만 표시
                  const shouldShowTask = isFirstTask || previousTaskCompleted;
                  
                  return shouldShowTask ? (
                    <div style={{ 
                      maxWidth: '800px',
                      width: '100%',
                      ...styles.taskModule
                    }}>
                      {cut.task.type === 'priority' && (
                        <PriorityTask 
                          task={cut.task} 
                          onComplete={(success, answer) => {
                            handleTaskComplete(index + 1, success, answer);
                          }} 
                        />
                      )}
                      
                      {cut.task.type === 'email' && (
                        <EmailTask 
                          task={cut.task} 
                          onComplete={(success, answer) => {
                            handleTaskComplete(index + 1, success, answer);
                          }} 
                        />
                      )}
                      
                      {cut.task.type === 'report' && (
                        <AdCampaignReportTask 
                          task={cut.task} 
                          onComplete={(success, answer) => {
                            handleTaskComplete(index + 1, success, answer);
                          }} 
                        />
                      )}
                      
                      {cut.task.type === 'creative' && (
                        <CreativeTask 
                          task={cut.task} 
                          onComplete={(success, answer) => {
                            handleTaskComplete(index + 1, success, answer);
                          }} 
                        />
                      )}
                      
                      {cut.task.type === 'storytelling' && (
                        <StorytellingTask 
                          task={cut.task} 
                          onComplete={(success, answer) => {
                            handleTaskComplete(index + 1, success, answer);
                          }} 
                        />
                      )}
                      
                      {cut.task.type === 'keyword' && (
                        <KeywordTask 
                          task={cut.task} 
                          onComplete={(success, answer) => {
                            handleTaskComplete(index + 1, success, answer);
                          }} 
                        />
                      )}
                      
                      {cut.task.type === 'campaign-execution' && (
                        <CampaignExecutionTask 
                          task={cut.task} 
                          onComplete={(success, answer) => {
                            handleTaskComplete(index + 1, success, answer);
                          }} 
                        />
                      )}

                      {cut.task.type === 'dashboard-build' && (
                        <DashboardBuildTask 
                          task={cut.task} 
                          onComplete={(success, answer) => {
                            handleTaskComplete(index + 1, success, answer);
                          }} 
                        />
                      )}

                      {cut.task.type === 'dashboard-analysis' && (
                        <DashboardAnalysisTask 
                          task={cut.task} 
                          onComplete={(success, answer) => {
                            handleTaskComplete(index + 1, success, answer);
                          }} 
                        />
                      )}

                      {cut.task.type === 'monthly-report' && (
                        <MonthlyReportTask 
                          task={cut.task} 
                          onComplete={(success, answer) => {
                            handleTaskComplete(index + 1, success, answer);
                          }} 
                        />
                      )}
                    </div>
                  ) : (
                    // 잠금 처리된 과제 표시
                    <div style={{ 
                      maxWidth: '800px',
                      width: '100%',
                      ...styles.taskModule
                    }}>
                      <div style={{ textAlign: 'center', padding: '3rem', color: '#999' }}>
                        <div style={{ fontSize: '3rem', marginBottom: '1rem' }}>🔒</div>
                        <h3>공개 전 LV{currentTaskIndex + 1} 과제</h3>
                        <p>이전 과제를 완료하면 열립니다</p>
                      </div>
                    </div>
                  );
                })()}
              </div>
            )}
          </React.Fragment>
        ))}
        
        {/* 1화 완료 시 - 2화로 이어서 보기 버튼 */}
        {episodeId === 1 && allTasksCompleted && (
          <div style={{ textAlign: 'center', padding: '3rem', background: '#f8f9fa', borderRadius: '12px', margin: '2rem 0' }}>
            <h3 style={{ marginBottom: '1rem', fontSize: '1.5rem' }}>🎉 1화 완료!</h3>
            <p style={{ marginBottom: '2rem', color: '#666', fontSize: '1.1rem' }}>
              수고하셨습니다! 과제 결과를 확인하거나 2화로 이어서 볼 수 있습니다.
            </p>
            <div style={{ display: 'flex', gap: '1rem', justifyContent: 'center', flexWrap: 'wrap' }}>
              <button 
                style={{
                  ...styles.startButton,
                  background: 'linear-gradient(135deg, #667eea 0%, #764ba2 100%)'
                }}
                onClick={() => setView({ page: 'experience', id: 1, episodeId: 2 })}
              >
                ▶ 2화 이어서 보기
              </button>
              <button 
                style={{
                  ...styles.startButton,
                  background: '#fff',
                  color: '#667eea',
                  border: '2px solid #667eea'
                }}
                onClick={() => setShowReport(true)}
              >
                결과 및 피드백 보기
              </button>
            </div>
          </div>
        )}
        
        {/* 2화 완료 시 - 3화로 이어서 보기 버튼 */}
        {episodeId === 2 && allTasksCompleted && (
          <div style={{ textAlign: 'center', padding: '3rem', background: '#f8f9fa', borderRadius: '12px', margin: '2rem 0' }}>
            <h3 style={{ marginBottom: '1rem', fontSize: '1.5rem' }}>🎉 2화 완료!</h3>
            <p style={{ marginBottom: '2rem', color: '#666', fontSize: '1.1rem' }}>
              수고하셨습니다! 과제 결과를 확인하거나 3화로 이어서 볼 수 있습니다.
            </p>
            <div style={{ display: 'flex', gap: '1rem', justifyContent: 'center', flexWrap: 'wrap' }}>
              <button 
                style={{
                  ...styles.startButton,
                  background: 'linear-gradient(135deg, #667eea 0%, #764ba2 100%)'
                }}
                onClick={() => setView({ page: 'experience', id: 1, episodeId: 3 })}
              >
                ▶ 3화 이어서 보기
              </button>
              <button 
                style={{
                  ...styles.startButton,
                  background: '#fff',
                  color: '#667eea',
                  border: '2px solid #667eea'
                }}
                onClick={() => setShowReport(true)}
              >
                결과 및 피드백 보기
              </button>
            </div>
          </div>
        )}
        
        {/* 3화 완료 시 - 4화로 이어서 보기 버튼 */}
        {episodeId === 3 && allTasksCompleted && (
          <div style={{ textAlign: 'center', padding: '3rem', background: '#f8f9fa', borderRadius: '12px', margin: '2rem 0' }}>
            <h3 style={{ marginBottom: '1rem', fontSize: '1.5rem' }}>🎉 3화 완료!</h3>
            <p style={{ marginBottom: '2rem', color: '#666', fontSize: '1.1rem' }}>
              수고하셨습니다! 과제 결과를 확인하거나 4화로 이어서 볼 수 있습니다.
            </p>
            <div style={{ display: 'flex', gap: '1rem', justifyContent: 'center', flexWrap: 'wrap' }}>
              <button 
                style={{
                  ...styles.startButton,
                  background: 'linear-gradient(135deg, #667eea 0%, #764ba2 100%)'
                }}
                onClick={() => setView({ page: 'experience', id: 1, episodeId: 4 })}
              >
                ▶ 4화 이어서 보기
              </button>
              <button 
                style={{
                  ...styles.startButton,
                  background: '#fff',
                  color: '#667eea',
                  border: '2px solid #667eea'
                }}
                onClick={() => setShowReport(true)}
              >
                결과 및 피드백 보기
              </button>
            </div>
          </div>
        )}
        
        {/* 4화 완료 시 - 최종 완료 */}
        {episodeId === 4 && allTasksCompleted && (
          <div style={{ textAlign: 'center', padding: '3rem', background: '#f8f9fa', borderRadius: '12px', margin: '2rem 0' }}>
            <h3 style={{ marginBottom: '1rem', fontSize: '1.5rem' }}>🎉 4화 완료!</h3>
            <p style={{ marginBottom: '2rem', color: '#666', fontSize: '1.1rem' }}>
              모든 에피소드를 완료하셨습니다! 과제 결과를 확인해보세요.
            </p>
            <div style={{ display: 'flex', gap: '1rem', justifyContent: 'center', flexWrap: 'wrap' }}>
              <button 
                style={{
                  ...styles.startButton,
                  background: 'linear-gradient(135deg, #667eea 0%, #764ba2 100%)'
                }}
                onClick={() => setShowReport(true)}
              >
                결과 및 피드백 보기
              </button>
              <button 
                style={{
                  ...styles.startButton,
                  background: '#fff',
                  color: '#667eea',
                  border: '2px solid #667eea'
                }}
                onClick={() => setView({ page: 'episodes', jobId: 1, jobTitle: '그로스 마케터 김민수' })}
              >
                에피소드 선택으로 돌아가기
              </button>
            </div>
          </div>
        )}
      </div>

      {/* 댓글 커뮤니티 섹션 */}
  <CommentsSection />
    </div>
  );
}

// === 댓글 커뮤니티 컴포넌트 ===
function CommentsSection() {
  const [sortOrder, setSortOrder] = useState('latest'); // 'latest' or 'popular'
  const [showAll, setShowAll] = useState(false);
  const [newComment, setNewComment] = useState('');
  const [commentLikes, setCommentLikes] = useState({}); // 댓글별 좋아요 수 관리

  // 가상 댓글 데이터
  const initialComments = [
    {
      id: 1,
      author: '마케팅초보',
      content: '진짜 실무에서 바로 쓸 수 있는 내용이네요! 특히 ROAS 설정 부분이 도움됐어요.',
      likes: 45,
      date: '2025-01-15',
      avatar: '👨‍💼'
    },
    {
      id: 2,
      author: '현직마케터',
      content: '대행사랑 일할 때 이런 식으로 메일 쓰면 정말 좋더라구요. 강추합니다!',
      likes: 38,
      date: '2025-01-14',
      avatar: '👩‍💻'
    },
    {
      id: 3,
      author: '취준생김철수',
      content: '과제가 생각보다 어렵네요 ㅠㅠ 그래도 실전같아서 좋아요!',
      likes: 22,
      date: '2025-01-16',
      avatar: '🎓'
    },
    {
      id: 4,
      author: '디지털마케터이순신',
      content: '채널별 전략 수립하는 부분 너무 유익했습니다. 실무 감각을 키울 수 있어요.',
      likes: 31,
      date: '2025-01-13',
      avatar: '⚡'
    },
    {
      id: 5,
      author: '스타트업러',
      content: '우리 회사 실제 상황이랑 너무 비슷해서 놀랐어요. 바로 적용해볼게요!',
      likes: 19,
      date: '2025-01-17',
      avatar: '🚀'
    }
  ];

  // 댓글에 좋아요 수 적용
  const allComments = initialComments.map(comment => ({
    ...comment,
    likes: commentLikes[comment.id] !== undefined ? commentLikes[comment.id] : comment.likes
  }));

  // 좋아요 버튼 핸들러
  const handleLike = (commentId) => {
    setCommentLikes(prev => ({
      ...prev,
      [commentId]: (prev[commentId] !== undefined ? prev[commentId] : initialComments.find(c => c.id === commentId).likes) + 1
    }));
  };

  // 정렬 처리
  const sortedComments = [...allComments].sort((a, b) => {
    if (sortOrder === 'popular') {
      return b.likes - a.likes;
    } else {
      return new Date(b.date) - new Date(a.date);
    }
  });

  // 표시할 댓글 수 결정
  const displayedComments = showAll ? sortedComments : sortedComments.slice(0, 3);

  const handleCommentSubmit = () => {
    if (newComment.trim()) {
      alert('댓글이 등록되었습니다!');
      setNewComment('');
    }
  };

  return (
    <div style={{
      maxWidth: '800px',
      margin: '4rem auto 0',
      padding: '0 1rem'
    }}>
      {/* 댓글 헤더 */}
      <div style={{
        borderTop: '2px solid #e8e8e8',
        paddingTop: '2rem',
        marginBottom: '2rem'
      }}>
        <h3 style={{
          fontSize: '1.5rem',
          fontWeight: '700',
          margin: '0 0 1rem 0',
          color: '#1a1a1a'
        }}>
          💬 댓글 ({allComments.length})
        </h3>
        
        {/* 정렬 버튼 */}
        <div style={{
          display: 'flex',
          gap: '0.5rem',
          marginBottom: '1.5rem'
        }}>
          <button
            onClick={() => setSortOrder('latest')}
            style={{
              padding: '0.5rem 1rem',
              backgroundColor: sortOrder === 'latest' ? '#667eea' : '#f5f5f5',
              color: sortOrder === 'latest' ? '#fff' : '#666',
              border: 'none',
              borderRadius: '6px',
              fontSize: '0.9rem',
              fontWeight: '500',
              cursor: 'pointer',
              transition: 'all 0.2s'
            }}
          >
            최신순
          </button>
          <button
            onClick={() => setSortOrder('popular')}
            style={{
              padding: '0.5rem 1rem',
              backgroundColor: sortOrder === 'popular' ? '#667eea' : '#f5f5f5',
              color: sortOrder === 'popular' ? '#fff' : '#666',
              border: 'none',
              borderRadius: '6px',
              fontSize: '0.9rem',
              fontWeight: '500',
              cursor: 'pointer',
              transition: 'all 0.2s'
            }}
          >
            인기순
          </button>
        </div>

        {/* 댓글 작성 폼 */}
        <div style={{
          backgroundColor: '#f9fafb',
          padding: '1.5rem',
          borderRadius: '12px',
          marginBottom: '2rem'
        }}>
          <textarea
            value={newComment}
            onChange={(e) => setNewComment(e.target.value)}
            placeholder="이 에피소드에 대한 의견을 공유해보세요..."
            style={{
              width: '100%',
              minHeight: '80px',
              padding: '0.75rem',
              border: '1px solid #e0e0e0',
              borderRadius: '8px',
              fontSize: '0.95rem',
              resize: 'vertical',
              fontFamily: 'inherit',
              marginBottom: '0.75rem'
            }}
          />
          <button
            onClick={handleCommentSubmit}
            style={{
              padding: '0.6rem 1.5rem',
              backgroundColor: '#667eea',
              color: '#fff',
              border: 'none',
              borderRadius: '8px',
              fontSize: '0.95rem',
              fontWeight: '600',
              cursor: 'pointer',
              transition: 'all 0.2s'
            }}
            onMouseEnter={(e) => e.target.style.backgroundColor = '#5568d3'}
            onMouseLeave={(e) => e.target.style.backgroundColor = '#667eea'}
          >
            댓글 등록
          </button>
        </div>
      </div>

      {/* 댓글 리스트 */}
      <div style={{
        display: 'flex',
        flexDirection: 'column',
        gap: '1.5rem'
      }}>
        {displayedComments.map(comment => (
          <div
            key={comment.id}
            style={{
              backgroundColor: '#fff',
              padding: '1.5rem',
              borderRadius: '12px',
              border: '1px solid #e8e8e8'
            }}
          >
            {/* 댓글 헤더 */}
            <div style={{
              display: 'flex',
              alignItems: 'center',
              marginBottom: '0.75rem',
              gap: '0.75rem'
            }}>
              <div style={{
                width: '40px',
                height: '40px',
                borderRadius: '50%',
                backgroundColor: '#f0f0f0',
                display: 'flex',
                alignItems: 'center',
                justifyContent: 'center',
                fontSize: '1.5rem'
              }}>
                {comment.avatar}
              </div>
              <div style={{ flex: 1 }}>
                <div style={{
                  fontWeight: '600',
                  color: '#1a1a1a',
                  fontSize: '0.95rem'
                }}>
                  {comment.author}
                </div>
                <div style={{
                  fontSize: '0.85rem',
                  color: '#999'
                }}>
                  {comment.date}
                </div>
              </div>
            </div>

            {/* 댓글 내용 */}
            <p style={{
              margin: '0 0 0.75rem 0',
              color: '#333',
              lineHeight: 1.6,
              fontSize: '0.95rem'
            }}>
              {comment.content}
            </p>

            {/* 좋아요 버튼 */}
            <button
              style={{
                display: 'flex',
                alignItems: 'center',
                gap: '0.4rem',
                padding: '0.4rem 0.8rem',
                backgroundColor: '#f5f5f5',
                border: 'none',
                borderRadius: '6px',
                fontSize: '0.85rem',
                color: '#666',
                cursor: 'pointer',
                transition: 'all 0.2s'
              }}
              onMouseEnter={(e) => {
                e.target.style.backgroundColor = '#ffe7e7';
                e.target.style.color = '#ff4d4f';
              }}
              onMouseLeave={(e) => {
                e.target.style.backgroundColor = '#f5f5f5';
                e.target.style.color = '#666';
              }}
              onClick={() => handleLike(comment.id)}
            >
              ❤️ {comment.likes}
            </button>
          </div>
        ))}
      </div>

      {/* 더보기 버튼 */}
      {!showAll && allComments.length > 3 && (
        <div style={{ textAlign: 'center', marginTop: '2rem' }}>
          <button
            onClick={() => setShowAll(true)}
            style={{
              padding: '0.75rem 2rem',
              backgroundColor: '#fff',
              color: '#667eea',
              border: '2px solid #667eea',
              borderRadius: '8px',
              fontSize: '1rem',
              fontWeight: '600',
              cursor: 'pointer',
              transition: 'all 0.2s'
            }}
            onMouseEnter={(e) => {
              e.target.style.backgroundColor = '#667eea';
              e.target.style.color = '#fff';
            }}
            onMouseLeave={(e) => {
              e.target.style.backgroundColor = '#fff';
              e.target.style.color = '#667eea';
            }}
          >
            더보기 ({allComments.length - 3}개 댓글 더 보기)
          </button>
        </div>
      )}

      {/* 접기 버튼 */}
      {showAll && (
        <div style={{ textAlign: 'center', marginTop: '2rem' }}>
          <button
            onClick={() => setShowAll(false)}
            style={{
              padding: '0.75rem 2rem',
              backgroundColor: '#f5f5f5',
              color: '#666',
              border: 'none',
              borderRadius: '8px',
              fontSize: '1rem',
              fontWeight: '600',
              cursor: 'pointer',
              transition: 'all 0.2s'
            }}
            onMouseEnter={(e) => e.target.style.backgroundColor = '#e8e8e8'}
            onMouseLeave={(e) => e.target.style.backgroundColor = '#f5f5f5'}
          >
            접기
          </button>
        </div>
      )}
    </div>
  );
}

function Footer() {
  return (
    <footer style={styles.footer}>
      <div style={styles.container}>
        <p>&copy; 2025 미리출근. All Rights Reserved.</p>
      </div>
    </footer>
  );

  
}

// --- 최종 렌더링될 메인 앱 ---
export default function App() {
  const [view, setView] = useState({ page: 'readme', id: null });

  const renderPage = () => {
    switch (view.page) {
      case 'readme':
        return <ReadmePage onStart={() => setView({ page: 'home' })} />;
      case 'detail':
        return <WebtoonDetailPage jobId={view.id} setView={setView} />;
      case 'experience':
        return <ExperiencePage jobId={view.id} episodeId={view.episodeId || 1} setView={setView} />;
      case 'episodes':
        return <EpisodesPage jobId={view.jobId} jobTitle={view.jobTitle} setView={setView} />;
      case 'category':
        return <CategoryPage category={view.category} setView={setView} />;
      case 'myExperience':
        return <MyExperiencePage setView={setView} />;
      case 'aptitudeTest':
        return <AptitudeTestPage setView={setView} />;
      case 'popularJobs':
        return <PopularJobsPage setView={setView} />;
      case 'subscription':
        return <SubscriptionPage setView={setView} />;
      case 'payment':
        return <PaymentPage setView={setView} />;
      case 'home':
        return <HomePage setView={setView} />;
      default:
        return <ReadmePage onStart={() => setView({ page: 'home' })} />;
    }
  };

  return (
    <>
      <style>{styles.global}</style>
      <div style={styles.appContainer}>
        {view.page !== 'readme' && <Header setView={setView} />}
        <main style={view.page === 'readme' ? styles.readmeContent : styles.mainContent}>
          {renderPage()}
        </main>
        {view.page !== 'readme' && <Footer />}
      </div>
      <Analytics />
    </>
  );
}
