import React, { useState } from 'react';
import './LoginSignup.css'; // add minimal css or reuse existing styles

const LoginSignup = ({ onClose, onSuccess }) => {
  const [step, setStep] = useState('enter'); // 'enter' or 'verify'
  const [email, setEmail] = useState('');
  const [phone, setPhone] = useState('');
  const [otp, setOtp] = useState('');
  const [sending, setSending] = useState(false);
  const [verifying, setVerifying] = useState(false);
  const [selectedChannel, setSelectedChannel] = useState(null); // 'email' or 'sms'

  const sendOtp = async (channel) => {
    if (!email && !phone) {
      alert("Enter email or phone to receive OTP");
      return;
    }
    setSending(true);
    try {
      const res = await fetch('http://localhost:5000/api/auth/request-otp', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ email, phone, channel })
      });
      const data = await res.json();
      if (!res.ok) throw new Error(data?.message || 'Failed to send OTP');
      alert(`OTP sent via ${channel}. (In demo mode OTP is logged on server console.)`);
      setSelectedChannel(channel);
      setStep('verify');
    } catch (err) {
      alert("Send OTP failed: " + err.message);
    } finally {
      setSending(false);
    }
  };

  const verifyOtp = async () => {
    if (!otp) {
      alert("Enter OTP");
      return;
    }
    setVerifying(true);
    try {
      const res = await fetch('http://localhost:5000/api/auth/verify-otp', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ email, phone, otp })
      });
      const data = await res.json();
      if (!res.ok) throw new Error(data?.message || 'OTP verify failed');
      // success — call onSuccess with email (if available) else phone-based fallback
      onSuccess(email || data.email || phone);
    } catch (err) {
      alert("Verify failed: " + err.message);
    } finally {
      setVerifying(false);
    }
  };

  return (
    <div className="login-overlay" onClick={onClose}>
      <div className="login-card" onClick={e => e.stopPropagation()}>
        <button className="login-close" onClick={onClose}>✕</button>
        <h2 className="login-title">Contractor Login</h2>

        {step === 'enter' && (
          <>
            <p className="login-sub">Enter Email or Mobile to receive OTP</p>
            <input
              className="login-input"
              type="email"
              placeholder="Email (recommended)"
              value={email}
              onChange={(e) => setEmail(e.target.value)}
            />
            <input
              className="login-input"
              type="tel"
              placeholder="Mobile (include country code e.g. +91...)"
              value={phone}
              onChange={(e) => setPhone(e.target.value)}
            />

            <div style={{ display: 'flex', gap: 8, marginTop: 8 }}>
              <button className="glow-btn" onClick={() => sendOtp('email')} disabled={sending}>
                {sending && selectedChannel === 'email' ? 'Sending...' : 'Send OTP (Email)'}
              </button>
              <button className="glow-btn" onClick={() => sendOtp('sms')} disabled={sending}>
                {sending && selectedChannel === 'sms' ? 'Sending...' : 'Send OTP (Mobile)'}
              </button>
            </div>

            <small style={{ display:'block', marginTop: 10, color:'#aaa' }}>
              Demo mode: OTP is printed to server console. Replace with real provider later.
            </small>
          </>
        )}

        {step === 'verify' && (
          <>
            <p className="login-sub">Enter the OTP sent to {selectedChannel === 'sms' ? phone : email}</p>
            <input
              className="login-input"
              type="text"
              placeholder="Enter OTP"
              value={otp}
              onChange={(e) => setOtp(e.target.value)}
            />
            <div style={{ display: 'flex', gap: 8 }}>
              <button className="glow-btn" onClick={verifyOtp} disabled={verifying}>
                {verifying ? 'Verifying...' : 'Verify & Continue'}
              </button>
              <button className="glow-btn" onClick={() => setStep('enter')}>Back</button>
            </div>
            <small style={{ display:'block', marginTop: 10, color:'#aaa' }}>
              Didn't get OTP? Try sending again.
            </small>
          </>
        )}

      </div>
    </div>
  );
};

export default LoginSignup;
