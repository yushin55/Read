import React, { useState } from 'react';
import styles from '../../styles/styles';

function Header({ setView }) {
  const [showAuthModal, setShowAuthModal] = useState(false);
  const [authMode, setAuthMode] = useState('login');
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

      {showAuthModal && (
        <div
          style={{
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
          <div
            style={{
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
                    onChange={(e) => setFormData({ ...formData, name: e.target.value })}
                    style={{
                      width: '100%',
                      padding: '0.85rem',
                      borderRadius: '10px',
                      border: '1px solid #e0e0e0',
                      fontSize: '0.95rem'
                    }}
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
                  onChange={(e) => setFormData({ ...formData, email: e.target.value })}
                  style={{
                    width: '100%',
                    padding: '0.85rem',
                    borderRadius: '10px',
                    border: '1px solid #e0e0e0',
                    fontSize: '0.95rem'
                  }}
                />
              </div>

              <div style={{ marginBottom: '1.25rem' }}>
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
                  onChange={(e) => setFormData({ ...formData, password: e.target.value })}
                  style={{
                    width: '100%',
                    padding: '0.85rem',
                    borderRadius: '10px',
                    border: '1px solid #e0e0e0',
                    fontSize: '0.95rem'
                  }}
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
                    onChange={(e) => setFormData({ ...formData, confirmPassword: e.target.value })}
                    style={{
                      width: '100%',
                      padding: '0.85rem',
                      borderRadius: '10px',
                      border: '1px solid #e0e0e0',
                      fontSize: '0.95rem'
                    }}
                  />
                </div>
              )}

              <button
                type="submit"
                style={{
                  width: '100%',
                  padding: '0.9rem',
                  backgroundColor: '#667eea',
                  color: '#fff',
                  border: 'none',
                  borderRadius: '10px',
                  fontSize: '1rem',
                  fontWeight: '600',
                  cursor: 'pointer',
                  transition: 'all 0.3s'
                }}
                onMouseEnter={(e) => {
                  e.currentTarget.style.backgroundColor = '#5568d3';
                }}
                onMouseLeave={(e) => {
                  e.currentTarget.style.backgroundColor = '#667eea';
                }}
              >
                {authMode === 'login' ? '로그인' : '회원가입'}
              </button>
            </form>
          </div>
        </div>
      )}
    </>
  );
}

export default Header;
