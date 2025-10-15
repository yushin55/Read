import React, { useState } from 'react';

function CommentsSection() {
  const [sortOrder, setSortOrder] = useState('latest');
  const [showAll, setShowAll] = useState(false);
  const [newComment, setNewComment] = useState('');
  const [commentLikes, setCommentLikes] = useState({});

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

  const allComments = initialComments.map(comment => ({
    ...comment,
    likes: commentLikes[comment.id] !== undefined ? commentLikes[comment.id] : comment.likes
  }));

  const handleLike = (commentId) => {
    setCommentLikes(prev => ({
      ...prev,
      [commentId]: (prev[commentId] !== undefined ? prev[commentId] : initialComments.find(c => c.id === commentId).likes) + 1
    }));
  };

  const sortedComments = [...allComments].sort((a, b) => {
    if (sortOrder === 'popular') {
      return b.likes - a.likes;
    }
    return new Date(b.date) - new Date(a.date);
  });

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

            <p style={{
              margin: '0 0 0.75rem 0',
              color: '#333',
              lineHeight: 1.6,
              fontSize: '0.95rem'
            }}>
              {comment.content}
            </p>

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

export default CommentsSection;
