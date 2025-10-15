import React, { useState } from 'react';
import styles from '../../styles/styles';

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
        <div
          style={{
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
          }}
        >
          이미지를 추가해주세요
        </div>
      )}
      <div style={styles.cutText}>
        <p style={{ margin: 0 }}>{cutData.text}</p>
      </div>
    </div>
  );
}

export default WebtoonCut;
