const colors = {
  primary: '#667eea',
  primaryDark: '#5568d3',
  accentAmber: '#ffc107',
  accentTeal: '#17a2b8',
  accentGreen: '#28a745',
  accentRed: '#ff7875',
  accentSuccess: '#52c41a',
  neutral100: '#f8f9fa',
  neutral200: '#f0f4ff',
  neutral300: '#f8f9ff',
  neutral400: '#e0e0e0',
  neutral500: '#dee2e6',
  neutral600: '#d0d6ff',
  neutral700: '#c53030',
  neutral800: '#276749',
  textPrimary: '#333',
  textSecondary: '#666',
  hintBg: '#fff3cd',
  hintBorder: '#ffc107',
  hintText: '#856404'
};

export const priorityTaskStyles = {
  container: {
    padding: '2rem',
    backgroundColor: '#fff',
    borderRadius: '12px',
    border: `2px solid ${colors.primary}`
  },
  title: {
    marginBottom: '1rem',
    fontSize: '1.3rem',
    color: colors.primary
  },
  description: {
    marginBottom: '1.5rem',
    color: colors.textSecondary,
    lineHeight: '1.6'
  },
  hintButton: {
    padding: '0.6rem 1.2rem',
    backgroundColor: colors.accentAmber,
    color: '#fff',
    border: 'none',
    borderRadius: '8px',
    cursor: 'pointer',
    fontWeight: 600,
    fontSize: '0.9rem'
  },
  hintBox: {
    backgroundColor: colors.hintBg,
    border: `1px solid ${colors.hintBorder}`,
    borderRadius: '8px',
    padding: '1rem',
    marginBottom: '1.5rem'
  },
  hintRow: {
    marginBottom: '1.25rem'
  },
  hintTitle: {
    color: colors.hintText,
    margin: 0,
    marginBottom: '0.5rem',
    fontSize: '0.95rem'
  },
  hintText: {
    margin: 0,
    color: colors.hintText,
    fontSize: '0.9rem',
    lineHeight: 1.6
  },
  optionWrapper: {
    marginBottom: '1.75rem'
  },
  optionBase: {
    padding: '1rem',
    marginBottom: '0.75rem',
    borderRadius: '10px',
    transition: 'all 0.2s ease'
  },
  optionUnselected: {
    border: `2px solid ${colors.neutral400}`,
    backgroundColor: '#fff',
    boxShadow: 'none'
  },
  optionSelected: {
    border: `2px solid ${colors.primary}`,
    backgroundColor: colors.neutral200,
    boxShadow: '0 4px 14px rgba(102, 126, 234, 0.15)'
  },
  optionContent: {
    display: 'flex',
    alignItems: 'flex-start',
    gap: '0.75rem'
  },
  optionRadio: (isSelected) => ({
    width: '24px',
    height: '24px',
    borderRadius: '50%',
    border: `2px solid ${isSelected ? colors.primary : '#ccc'}`,
    display: 'flex',
    alignItems: 'center',
    justifyContent: 'center',
    backgroundColor: isSelected ? colors.primary : '#fff'
  }),
  optionRadioInner: {
    width: '10px',
    height: '10px',
    borderRadius: '50%',
    backgroundColor: '#fff'
  },
  optionText: {
    flex: 1,
    lineHeight: 1.5,
    color: colors.textPrimary
  },
  submitButton: {
    width: '100%',
    padding: '0.9rem',
    backgroundColor: colors.primary,
    color: '#fff',
    border: 'none',
    borderRadius: '10px',
    fontSize: '1rem',
    fontWeight: 700,
    cursor: 'pointer',
    transition: 'transform 0.2s ease'
  },
  resultBox: (isCorrect) => ({
    marginTop: '1.5rem',
    padding: '1.2rem',
    borderRadius: '10px',
    border: `2px solid ${isCorrect ? colors.accentSuccess : colors.accentRed}`,
    backgroundColor: isCorrect ? 'rgba(82, 196, 26, 0.1)' : 'rgba(255, 120, 117, 0.08)',
    color: isCorrect ? colors.neutral800 : colors.neutral700,
    fontWeight: 600,
    lineHeight: 1.5
  }),
  hover: {
    borderColor: colors.primary,
    backgroundColor: '#f8f9ff'
  }
};

export const emailTaskStyles = {
  container: {
    padding: '2rem',
    backgroundColor: '#fff',
    borderRadius: '12px',
    border: `2px solid ${colors.primary}`
  },
  title: {
    marginBottom: '1rem',
    fontSize: '1.3rem',
    color: colors.primary
  },
  description: {
    marginBottom: '1.5rem',
    color: colors.textSecondary,
    lineHeight: '1.6'
  },
  requirementBox: {
    padding: '1rem',
    marginBottom: '1.5rem',
    backgroundColor: colors.hintBg,
    border: `1px solid ${colors.hintBorder}`,
    borderRadius: '8px'
  },
  requirementLabel: {
    color: colors.hintText
  },
  requirementList: {
    margin: '0.5rem 0 0 1.5rem',
    color: colors.hintText
  },
  toolsRow: {
    marginBottom: '1rem',
    display: 'flex',
    gap: '0.5rem',
    flexWrap: 'wrap'
  },
  hintButton: {
    padding: '0.6rem 1.2rem',
    backgroundColor: colors.accentAmber,
    color: '#fff',
    border: 'none',
    borderRadius: '8px',
    fontSize: '0.9rem',
    fontWeight: '600',
    cursor: 'pointer'
  },
  sampleButton: {
    padding: '0.5rem 1rem',
    backgroundColor: colors.accentTeal,
    color: '#fff',
    border: 'none',
    borderRadius: '6px',
    cursor: 'pointer',
    fontSize: '0.9rem'
  },
  insertButton: {
    padding: '0.5rem 1rem',
    backgroundColor: colors.accentGreen,
    color: '#fff',
    border: 'none',
    borderRadius: '6px',
    cursor: 'pointer',
    fontSize: '0.9rem'
  },
  hintBox: {
    padding: '1rem',
    marginBottom: '1.5rem',
    backgroundColor: colors.hintBg,
    border: `1px solid ${colors.hintBorder}`,
    borderRadius: '8px'
  },
  hintTitle: {
    color: colors.hintText,
    marginTop: 0,
    fontSize: '0.95rem'
  },
  hintList: {
    margin: 0,
    paddingLeft: '1.5rem',
    color: colors.hintText,
    fontSize: '0.9rem'
  },
  sampleDataBox: {
    padding: '1rem',
    marginBottom: '1.5rem',
    backgroundColor: colors.neutral100,
    border: `1px solid ${colors.neutral500}`,
    borderRadius: '8px',
    fontSize: '0.9rem'
  },
  inputWrapper: {
    marginBottom: '1.2rem'
  },
  inputLabel: {
    display: 'block',
    marginBottom: '0.5rem',
    fontWeight: 600,
    color: colors.textPrimary
  },
  input: {
    width: '100%',
    padding: '0.75rem',
    border: `2px solid ${colors.neutral400}`,
    borderRadius: '8px',
    fontSize: '0.95rem',
    transition: 'border-color 0.2s ease'
  },
  readOnlyInput: {
    backgroundColor: colors.neutral300,
    color: '#555',
    cursor: 'not-allowed'
  },
  textarea: {
    minHeight: '220px',
    resize: 'vertical',
    lineHeight: 1.6
  },
  counter: {
    marginTop: '0.4rem',
    fontSize: '0.85rem',
    color: colors.textSecondary,
    textAlign: 'right'
  },
  submitButton: {
    width: '100%',
    padding: '0.9rem',
    backgroundColor: colors.primary,
    color: '#fff',
    border: 'none',
    borderRadius: '8px',
    fontSize: '1rem',
    fontWeight: 'bold',
    cursor: 'pointer',
    transition: 'all 0.2s ease'
  }
};

export const storytellingTaskStyles = {
  container: {
    padding: '2rem',
    backgroundColor: '#fff',
    borderRadius: '12px',
    border: `2px solid ${colors.primary}`
  },
  title: {
    marginBottom: '1rem',
    fontSize: '1.3rem',
    color: colors.primary
  },
  description: {
    marginBottom: '1.5rem',
    color: colors.textSecondary,
    lineHeight: '1.6'
  },
  targetBox: {
    padding: '1rem',
    marginBottom: '1.5rem',
    backgroundColor: '#e7f3ff',
    border: '1px solid #2196F3',
    borderRadius: '8px'
  },
  targetLabel: {
    color: '#1565C0'
  },
  targetList: {
    margin: '0.5rem 0 0 1.5rem',
    color: '#1565C0'
  },
  actionRow: {
    marginBottom: '1rem',
    display: 'flex',
    gap: '0.5rem',
    flexWrap: 'wrap'
  },
  sampleToggle: {
    padding: '0.5rem 1rem',
    backgroundColor: colors.accentTeal,
    color: '#fff',
    border: 'none',
    borderRadius: '6px',
    cursor: 'pointer',
    fontSize: '0.9rem'
  },
  sampleLoad: {
    padding: '0.5rem 1rem',
    backgroundColor: colors.accentGreen,
    color: '#fff',
    border: 'none',
    borderRadius: '6px',
    cursor: 'pointer',
    fontSize: '0.9rem'
  },
  sampleBox: {
    padding: '1rem',
    marginBottom: '1.5rem',
    backgroundColor: colors.neutral100,
    border: `1px solid ${colors.neutral500}`,
    borderRadius: '8px',
    fontSize: '0.9rem'
  },
  sampleEntry: {
    marginTop: '1rem',
    paddingTop: '1rem'
  },
  sampleEntryDivider: {
    borderTop: '1px solid #ddd'
  },
  sampleText: {
    margin: '0.5rem 0',
    fontSize: '0.85rem',
    whiteSpace: 'pre-line'
  },
  inputWrapper: {
    marginBottom: '1.5rem'
  },
  inputLabel: {
    display: 'block',
    marginBottom: '0.5rem',
    fontWeight: 600,
    color: colors.textPrimary
  },
  select: {
    width: '100%',
    padding: '0.75rem',
    border: `2px solid ${colors.neutral400}`,
    borderRadius: '8px',
    fontSize: '0.95rem',
    transition: 'border-color 0.2s ease'
  },
  textarea: {
    width: '100%',
    padding: '0.75rem',
    border: `2px solid ${colors.neutral400}`,
    borderRadius: '8px',
    fontSize: '0.95rem',
    minHeight: '160px',
    lineHeight: 1.6,
    transition: 'border-color 0.2s ease'
  },
  submitButton: {
    width: '100%',
    padding: '0.9rem',
    backgroundColor: colors.primary,
    color: '#fff',
    border: 'none',
    borderRadius: '10px',
    fontSize: '1rem',
    fontWeight: 700,
    cursor: 'pointer',
    transition: 'transform 0.2s ease'
  }
};

export const hoverStates = {
  primaryButton: colors.primaryDark,
  emailSubmit: colors.primaryDark,
  optionHover: {
    borderColor: colors.primary,
    backgroundColor: '#f8f9ff'
  },
  inputFocus: colors.primary
};

export default {
  colors,
  priorityTaskStyles,
  emailTaskStyles,
  storytellingTaskStyles,
  hoverStates
};
