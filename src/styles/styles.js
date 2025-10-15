const styles = {
  global: `
    body { margin: 0; background-color: #fff; color: #333; font-family: sans-serif; }
    * { box-sizing: border-box; }
  `,
  appContainer: {
    display: 'flex',
    flexDirection: 'column',
    minHeight: '100vh',
  },
  mainContent: {
    flex: 1,
  },
  readmeContent: {
    flex: 1,
    padding: 0,
    margin: 0,
  },
  container: {
    width: '100%',
    margin: '0',
    padding: '0 2rem',
  },
  header: {
    width: '100%',
    backgroundColor: '#fff',
    borderBottom: '1px solid #e0e0e0',
  },
  headerContent: {
    display: 'flex',
    justifyContent: 'space-between',
    alignItems: 'center',
    height: '64px',
  },
  logo: {
    fontSize: '1.5rem',
    fontWeight: '700',
    color: '#4a90e2',
    cursor: 'pointer',
  },
  navLink: { cursor: 'pointer', fontWeight: 500 },
  heroSection: {
    width: '100%',
    backgroundColor: '#f4f6f8',
    padding: '5rem 0',
    textAlign: 'center',
  },
  heroTitle: {
    fontSize: '2.8rem',
    fontWeight: 'bold',
    margin: '0 0 1rem 0',
  },
  heroSubtitle: {
    fontSize: '1.2rem',
    color: '#555',
  },
  jobListSection: {
    padding: '4rem 0',
  },
  jobListGrid: {
    display: 'grid',
    gridTemplateColumns: 'repeat(auto-fill, minmax(300px, 1fr))',
    gap: '2rem',
  },
  card: {
    backgroundColor: '#ffffff',
    border: '1px solid #e0e0e0',
    borderRadius: '8px',
    overflow: 'hidden',
    cursor: 'pointer',
    transition: 'transform 0.2s, box-shadow 0.2s',
  },
  cardHover: {},
  cardThumbnail: {
    height: '180px',
    background: '#e9ecef',
    display: 'flex',
    alignItems: 'center',
    justifyContent: 'center',
    color: '#868e96',
  },
  cardContent: {
    padding: '1.5rem',
  },
  cardTitle: {
    margin: '0 0 0.5rem 0',
    fontSize: '1.25rem',
  },
  cardDescription: {
    color: '#666',
    lineHeight: 1.5,
  },
  footer: {
    width: '100%',
    backgroundColor: '#343a40',
    color: '#f8f9fa',
    padding: '2rem 0',
    textAlign: 'center',
  },
  detailContainer: { background: '#fff', padding: '2rem', borderRadius: '8px', textAlign: 'center' },
  startButton: { display: 'inline-block', backgroundColor: '#4a90e2', color: '#fff', padding: '1rem 2.5rem', borderRadius: '8px', fontSize: '1.2rem', fontWeight: 'bold', cursor: 'pointer', border: 'none' },
  experienceContainer: {
    maxWidth: '1400px',
    margin: '0 auto',
    padding: '2rem 1rem',
    display: 'flex',
    flexDirection: 'column',
    gap: '0'
  },
  webtoonViewer: {
    width: '100%',
    display: 'flex',
    flexDirection: 'column',
    gap: '0'
  },
  cut: {
    minHeight: '600px',
    display: 'flex',
    flexDirection: 'column',
    alignItems: 'center',
    justifyContent: 'center',
    background: '#f0f0f0',
    marginBottom: '2px',
    fontSize: '1.5rem',
    padding: '2rem',
    borderBottom: '2px solid #ddd',
    position: 'relative',
    overflow: 'hidden'
  },
  cutImage: {
    maxWidth: '800px',
    width: '100%',
    height: 'auto',
    objectFit: 'contain',
    marginBottom: '1rem'
  },
  cutText: {
    fontSize: '1.1rem',
    color: '#333',
    textAlign: 'center',
    padding: '1.5rem',
    background: 'rgba(255, 255, 255, 0.95)',
    borderRadius: '12px',
    maxWidth: '700px',
    lineHeight: 1.6,
    boxShadow: '0 2px 8px rgba(0,0,0,0.1)'
  },
  taskModule: {
    width: '100%',
    border: '2px solid #4a90e2',
    padding: '2rem',
    background: '#fff',
    borderRadius: '8px',
    margin: '1rem 0'
  },
  messenger: { padding: '0' },
  chatWindow: { background: '#f9f9f9', padding: '1rem', marginBottom: '1rem', borderRadius: '4px' },
  textarea: { width: '100%', height: '100px', marginBottom: '1rem', boxSizing: 'border-box', padding: '0.5rem' },
  reportContainer: {
    maxWidth: '900px',
    margin: '0 auto',
    padding: '0',
    background: 'transparent'
  },
  reportHeader: {
    textAlign: 'center',
    padding: '3rem 2rem',
    background: 'linear-gradient(135deg, #667eea 0%, #764ba2 100%)',
    color: '#fff',
    marginBottom: '3rem'
  },
  scoreCircle: {
    width: '140px',
    height: '140px',
    borderRadius: '50%',
    background: '#fff',
    display: 'flex',
    flexDirection: 'column',
    alignItems: 'center',
    justifyContent: 'center',
    margin: '2rem auto 1.5rem',
    boxShadow: '0 8px 16px rgba(0,0,0,0.1)'
  },
  scoreGrade: {
    fontSize: '4rem',
    fontWeight: 'bold',
    lineHeight: 1,
    margin: 0
  },
  scoreText: {
    fontSize: '0.9rem',
    color: '#666',
    marginTop: '0.25rem'
  },
  statsRow: {
    display: 'flex',
    gap: '1rem',
    justifyContent: 'center',
    marginTop: '1rem'
  },
  statBox: {
    background: 'rgba(255,255,255,0.2)',
    padding: '0.75rem 1.5rem',
    borderRadius: '8px',
    textAlign: 'center'
  },
  taskReviewCard: {
    background: '#fff',
    borderRadius: '16px',
    padding: '2rem',
    marginBottom: '1.5rem',
    boxShadow: '0 2px 8px rgba(0,0,0,0.06)',
    border: 'none',
    transition: 'transform 0.2s, box-shadow 0.2s'
  },
  taskReviewCardHover: {
    transform: 'translateY(-2px)',
    boxShadow: '0 4px 12px rgba(0,0,0,0.1)'
  },
  taskHeader: {
    display: 'flex',
    alignItems: 'center',
    justifyContent: 'space-between',
    marginBottom: '1.5rem',
    paddingBottom: '1rem',
    borderBottom: '2px solid #f0f0f0'
  },
  taskNumber: {
    width: '32px',
    height: '32px',
    borderRadius: '50%',
    background: '#f0f0f0',
    display: 'flex',
    alignItems: 'center',
    justifyContent: 'center',
    fontWeight: 'bold',
    fontSize: '0.9rem',
    color: '#666',
    marginRight: '0.75rem'
  },
  taskTitle: {
    fontSize: '1.25rem',
    fontWeight: '600',
    color: '#333',
    margin: 0,
    flex: 1
  },
  statusBadge: {
    padding: '0.5rem 1rem',
    borderRadius: '20px',
    fontSize: '0.875rem',
    fontWeight: '600',
    display: 'flex',
    alignItems: 'center',
    gap: '0.5rem'
  },
  correctBadge: {
    background: '#e8f5e9',
    color: '#2e7d32'
  },
  incorrectBadge: {
    background: '#ffebee',
    color: '#c62828'
  },
  answerSection: {
    background: '#fafafa',
    borderRadius: '12px',
    padding: '1.25rem',
    marginBottom: '1.25rem',
    border: '1px solid #e0e0e0'
  },
  answerLabel: {
    fontSize: '0.875rem',
    fontWeight: '600',
    color: '#666',
    marginBottom: '0.5rem',
    display: 'block'
  },
  answerContent: {
    fontSize: '0.95rem',
    color: '#333',
    lineHeight: 1.6,
    margin: 0
  },
  feedbackSection: {
    background: 'linear-gradient(135deg, #fff9e6 0%, #fff3cc 100%)',
    borderRadius: '12px',
    padding: '1.25rem',
    marginBottom: '1.25rem',
    border: 'none'
  },
  feedbackTitle: {
    fontSize: '0.95rem',
    fontWeight: '600',
    color: '#f57c00',
    marginBottom: '0.75rem',
    display: 'flex',
    alignItems: 'center',
    gap: '0.5rem'
  },
  feedbackText: {
    fontSize: '0.95rem',
    color: '#5d4037',
    lineHeight: 1.7,
    margin: 0
  },
  tipsSection: {
    background: 'linear-gradient(135deg, #e3f2fd 0%, #e1f5fe 100%)',
    borderRadius: '12px',
    padding: '1.5rem',
    border: 'none'
  },
  tipsTitle: {
    fontSize: '1rem',
    fontWeight: '600',
    color: '#1976d2',
    marginBottom: '1rem',
    display: 'flex',
    alignItems: 'center',
    gap: '0.5rem'
  },
  tipsList: {
    listStyle: 'none',
    padding: 0,
    margin: 0
  },
  tipItem: {
    fontSize: '0.95rem',
    color: '#424242',
    lineHeight: 1.7,
    marginBottom: '0.75rem',
    paddingLeft: '1.5rem',
    position: 'relative'
  },
  tipBullet: {
    position: 'absolute',
    left: 0,
    color: '#1976d2',
    fontWeight: 'bold'
  },
  summaryCard: {
    background: 'linear-gradient(135deg, #667eea 0%, #764ba2 100%)',
    color: '#fff',
    padding: '2.5rem',
    borderRadius: '16px',
    marginTop: '3rem',
    marginBottom: '2rem',
    boxShadow: '0 4px 20px rgba(102, 126, 234, 0.3)'
  },
  summaryTitle: {
    fontSize: '1.5rem',
    fontWeight: '600',
    margin: '0 0 1rem 0'
  },
  summaryText: {
    fontSize: '1.05rem',
    lineHeight: 1.8,
    margin: 0,
    opacity: 0.95
  },
  actionButtons: {
    display: 'flex',
    gap: '1rem',
    justifyContent: 'center',
    marginTop: '2rem'
  },
  primaryButton: {
    background: '#667eea',
    color: '#fff',
    padding: '1rem 2rem',
    borderRadius: '12px',
    fontSize: '1.05rem',
    fontWeight: '600',
    cursor: 'pointer',
    border: 'none',
    transition: 'all 0.3s',
    boxShadow: '0 4px 12px rgba(102, 126, 234, 0.3)'
  },
  secondaryButton: {
    background: '#fff',
    color: '#667eea',
    padding: '1rem 2rem',
    borderRadius: '12px',
    fontSize: '1.05rem',
    fontWeight: '600',
    cursor: 'pointer',
    border: 'none',
    transition: 'all 0.3s'
  }
};

export default styles;
