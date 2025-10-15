import React from 'react';
import styles from '../styles/styles';

function PaymentPage() {
  return (
    <div style={{ backgroundColor: '#f9fafb', minHeight: '100vh', paddingTop: '2rem', paddingBottom: '4rem' }}>
      <div style={styles.container}>
        <h1 style={{ fontSize: '2.5rem', fontWeight: '700', margin: '0 0 1rem 0' }}>결제내역</h1>
        <p style={{ fontSize: '1.1rem', color: '#666', marginBottom: '3rem' }}>
          결제 및 구독 이력을 확인하세요
        </p>

        <div style={{
          backgroundColor: '#fff',
          padding: '3rem',
          borderRadius: '16px',
          textAlign: 'center',
          border: '1px solid #e8e8e8'
        }}>
          <div style={{ fontSize: '4rem', marginBottom: '1.5rem' }}>💳</div>
          <p style={{ color: '#999', fontSize: '1.1rem' }}>
            결제 내역이 없습니다
          </p>
        </div>
      </div>
    </div>
  );
}

export default PaymentPage;
