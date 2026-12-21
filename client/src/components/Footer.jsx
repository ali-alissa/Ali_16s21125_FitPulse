import { useLocation } from 'react-router-dom';

const Footer = () => {
  const { pathname } = useLocation();
  const isBillsPage = pathname === '/admin/bills';
  const footerStyle = {
    background: isBillsPage
      ? 'linear-gradient(110deg, #1d4ed8, #6d28d9, #312e81)'
      : '#fff',
    borderTop: '1px solid #ccc',
    padding: '12px',
    textAlign: 'center',
    fontSize: '12px',
    color: isBillsPage ? '#fff' : '#666'
  };

  return (
    <footer style={footerStyle}>
      FitPulse 2026. Simple, flat & direct fitness platform.
    </footer>
  );
};

export default Footer;
