export default function Home() {
  return (
    <div style={{
      display: 'flex',
      flexDirection: 'column',
      alignItems: 'center',
      justifyContent: 'center',
      minHeight: '100vh',
      backgroundColor: '#1a1a1a',
      fontFamily: 'Arial, sans-serif'
    }}>
      <h1 style={{
        color: '#fff',
        fontSize: '3rem',
        marginBottom: '2rem'
      }}>
        Flamuri Shqiptar
      </h1>

      <div style={{
        position: 'relative',
        width: '400px',
        height: '280px',
        backgroundColor: '#E41E20',
        border: '2px solid #000',
        boxShadow: '0 10px 30px rgba(0,0,0,0.5)'
      }}>
        <svg
          viewBox="0 0 400 280"
          style={{
            position: 'absolute',
            top: 0,
            left: 0,
            width: '100%',
            height: '100%'
          }}
        >
          <g transform="translate(200, 140)">
            <path
              d="M 0,-60 L -15,-40 L -35,-45 L -25,-25 L -40,-10 L -20,-15 L -10,5 L 0,-15 L 10,5 L 20,-15 L 40,-10 L 25,-25 L 35,-45 L 15,-40 Z"
              fill="#000"
              stroke="#000"
              strokeWidth="1"
            />
            <path
              d="M -20,0 Q -30,10 -35,25 L -25,30 L -30,45 L -15,40 L -10,55 L 0,45 L 10,55 L 15,40 L 30,45 L 25,30 L 35,25 Q 30,10 20,0"
              fill="#000"
              stroke="#000"
              strokeWidth="1"
            />
            <ellipse cx="0" cy="-5" rx="25" ry="20" fill="#000" />
            <path
              d="M -8,-25 L -5,-10 L 5,-10 L 8,-25 Q 8,-30 5,-32 Q 0,-35 -5,-32 Q -8,-30 -8,-25 Z"
              fill="#000"
            />
          </g>
        </svg>
      </div>

      <p style={{
        color: '#ccc',
        fontSize: '1.2rem',
        marginTop: '2rem'
      }}>
        Kuq e Zi - Red and Black
      </p>
    </div>
  );
}
