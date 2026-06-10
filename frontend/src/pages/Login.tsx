import { useState } from 'react';
import { useNavigate, Link } from 'react-router-dom';
import { useAuth } from '../context/AuthContext';
import { Eye, EyeOff, Shield, Lock, ArrowLeft, Mail, KeyRound } from 'lucide-react';

type LoginState = 'login' | 'mfa' | 'forgot-email' | 'forgot-otp' | 'forgot-reset';

const Login = () => {
  const { login } = useAuth();
  const navigate = useNavigate();
  
  // States
  const [viewState, setViewState] = useState<LoginState>('login');
  const [username, setUsername] = useState('');
  const [password, setPassword] = useState('');
  const [otp, setOtp] = useState('');
  const [email, setEmail] = useState('');
  const [newPassword, setNewPassword] = useState('');
  
  // UI States
  const [showPassword, setShowPassword] = useState(false);
  const [isLoading, setIsLoading] = useState(false);
  const [error, setError] = useState('');
  const [success, setSuccess] = useState('');

  const resetMessages = () => { setError(''); setSuccess(''); };

  // Handlers
  const handleLoginSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    resetMessages();
    setIsLoading(true);
    // Mock login verification
    const success = await login(username, password);
    setIsLoading(false);
    
    if (success) {
      // Mock checking if MFA is enabled. Let's pretend "admin" has MFA enabled.
      if (username.toLowerCase() === 'admin') {
        setViewState('mfa');
      } else {
        navigate('/dashboard');
      }
    } else {
      setError('Invalid credentials. Check username and password.');
    }
  };

  const handleMfaSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    resetMessages();
    setIsLoading(true);
    await new Promise(r => setTimeout(r, 600));
    setIsLoading(false);
    
    if (otp === '123456') {
      navigate('/dashboard');
    } else {
      setError('Invalid Authenticator Code. Try "123456".');
    }
  };

  const handleForgotEmailSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    resetMessages();
    setIsLoading(true);
    await new Promise(r => setTimeout(r, 800));
    setIsLoading(false);
    setSuccess(`OTP sent to ${email}`);
    setViewState('forgot-otp');
  };

  const handleForgotOtpSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    resetMessages();
    setIsLoading(true);
    await new Promise(r => setTimeout(r, 600));
    setIsLoading(false);
    
    if (otp === '0000') {
      setViewState('forgot-reset');
    } else {
      setError('Invalid OTP code. Try "0000".');
    }
  };

  const handleResetPasswordSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    resetMessages();
    setIsLoading(true);
    await new Promise(r => setTimeout(r, 600));
    setIsLoading(false);
    setSuccess('Password reset successfully. You can now login.');
    setViewState('login');
    setPassword('');
  };

  return (
    <div className="min-h-screen bg-background relative overflow-hidden flex items-center justify-center">
      {/* Animated background grid */}
      <div className="absolute inset-0 login-grid-bg opacity-20" />

      {/* Glowing orbs */}
      <div className="absolute top-1/4 left-1/4 w-[400px] h-[400px] bg-primary/10 rounded-full blur-3xl animate-pulse" />
      <div className="absolute bottom-1/4 right-1/4 w-[400px] h-[400px] bg-purple-600/10 rounded-full blur-3xl animate-pulse" style={{ animationDelay: '1.5s' }} />

      {/* Main card */}
      <div className="relative w-full max-w-md mx-4">
        {/* Glow border */}
        <div className="absolute -inset-0.5 bg-gradient-to-r from-primary/30 via-purple-500/20 to-primary/30 rounded-2xl blur-sm" />

        <div className="relative bg-surface/80 backdrop-blur-xl border border-border/80 rounded-2xl p-8 shadow-2xl">
          
          {/* Top navigation - Return Home */}
          <div className="absolute top-4 left-4">
            <Link to="/" className="text-muted hover:text-white transition-colors flex items-center gap-1.5 text-xs bg-white/5 hover:bg-white/10 px-2 py-1 rounded-md border border-white/5">
              <ArrowLeft size={12} /> Home
            </Link>
          </div>

          {/* Logo — hero display, NO text */}
          <div className="flex flex-col items-center mb-8 mt-4">
            <div className="h-24 w-full flex items-center justify-center drop-shadow-[0_0_20px_rgba(99,102,241,0.4)]">
              <img src="/logo.png" alt="NexusAI Logo" className="h-24 w-auto object-contain transition-transform hover:scale-105" />
            </div>
          </div>

          {/* Error/Success Messages */}
          {error && (
            <div className="mb-4 flex items-center gap-2 p-3 bg-danger/10 border border-danger/30 rounded-lg text-danger text-xs animate-in slide-in-from-top-2">
              <Lock size={12} /> {error}
            </div>
          )}
          {success && (
            <div className="mb-4 flex items-center gap-2 p-3 bg-accent/10 border border-accent/30 rounded-lg text-accent text-xs animate-in slide-in-from-top-2">
              <Shield size={12} /> {success}
            </div>
          )}

          {/* VIEWS */}
          {viewState === 'login' && (
            <div className="animate-in fade-in zoom-in-95 duration-200">
              <div className="text-center mb-6">
                <h2 className="text-lg font-semibold text-white">Sign In to Control Plane</h2>
                <p className="text-xs text-muted mt-1">Authorized personnel only</p>
              </div>

              <form onSubmit={handleLoginSubmit} className="space-y-4">
                <div>
                  <label className="block text-xs font-medium text-muted mb-1.5 uppercase tracking-wider">Username</label>
                  <input
                    type="text"
                    value={username}
                    onChange={(e) => setUsername(e.target.value)}
                    className="w-full bg-background/70 border border-border rounded-lg px-4 py-2.5 text-sm text-white placeholder-muted/50 focus:outline-none focus:border-primary focus:ring-1 focus:ring-primary/30 transition-all"
                    placeholder="Enter username"
                    required
                  />
                </div>

                <div>
                  <div className="flex items-center justify-between mb-1.5">
                    <label className="block text-xs font-medium text-muted uppercase tracking-wider">Password</label>
                    <button type="button" onClick={() => setViewState('forgot-email')} className="text-xs text-primary hover:text-primary/80 transition-colors">
                      Forgot Password?
                    </button>
                  </div>
                  <div className="relative">
                    <input
                      type={showPassword ? 'text' : 'password'}
                      value={password}
                      onChange={(e) => setPassword(e.target.value)}
                      className="w-full bg-background/70 border border-border rounded-lg px-4 py-2.5 pr-10 text-sm text-white placeholder-muted/50 focus:outline-none focus:border-primary focus:ring-1 focus:ring-primary/30 transition-all"
                      placeholder="••••••••"
                      required
                    />
                    <button
                      type="button"
                      onClick={() => setShowPassword(!showPassword)}
                      className="absolute right-3 top-1/2 -translate-y-1/2 text-muted hover:text-white transition-colors"
                    >
                      {showPassword ? <EyeOff size={16} /> : <Eye size={16} />}
                    </button>
                  </div>
                </div>

                <button
                  type="submit"
                  disabled={isLoading}
                  className="w-full mt-2 bg-gradient-to-r from-primary to-blue-500 hover:from-blue-500 hover:to-primary text-white font-semibold py-2.5 rounded-lg text-sm transition-all shadow-lg shadow-primary/20 flex items-center justify-center gap-2"
                >
                  {isLoading ? 'Authenticating...' : <><Shield size={15} /> Login</>}
                </button>
              </form>
            </div>
          )}

          {viewState === 'mfa' && (
            <div className="animate-in slide-in-from-right-4 fade-in duration-200">
              <div className="text-center mb-6">
                <div className="w-12 h-12 bg-primary/10 rounded-full flex items-center justify-center mx-auto mb-3 border border-primary/20">
                  <KeyRound className="text-primary" size={20} />
                </div>
                <h2 className="text-lg font-semibold text-white">Two-Factor Authentication</h2>
                <p className="text-xs text-muted mt-1">Enter the 6-digit code from your authenticator app.</p>
              </div>

              <form onSubmit={handleMfaSubmit} className="space-y-4">
                <div>
                  <input
                    type="text"
                    value={otp}
                    onChange={(e) => setOtp(e.target.value)}
                    className="w-full bg-background/70 border border-border rounded-lg px-4 py-3 text-center text-xl tracking-widest text-white placeholder-muted/30 focus:outline-none focus:border-primary focus:ring-1 focus:ring-primary/30 transition-all"
                    placeholder="000000"
                    maxLength={6}
                    required
                  />
                </div>
                <button
                  type="submit"
                  disabled={isLoading || otp.length < 6}
                  className="w-full bg-gradient-to-r from-primary to-blue-500 hover:from-blue-500 hover:to-primary text-white font-semibold py-2.5 rounded-lg text-sm transition-all disabled:opacity-50"
                >
                  {isLoading ? 'Verifying...' : 'Verify Code'}
                </button>
                <button type="button" onClick={() => setViewState('login')} className="w-full py-2 text-sm text-muted hover:text-white transition-colors">
                  Cancel
                </button>
              </form>
            </div>
          )}

          {viewState === 'forgot-email' && (
            <div className="animate-in slide-in-from-right-4 fade-in duration-200">
              <div className="text-center mb-6">
                <div className="w-12 h-12 bg-purple-500/10 rounded-full flex items-center justify-center mx-auto mb-3 border border-purple-500/20">
                  <Mail className="text-purple-400" size={20} />
                </div>
                <h2 className="text-lg font-semibold text-white">Reset Password</h2>
                <p className="text-xs text-muted mt-1">Enter your email address and we'll send you an OTP.</p>
              </div>

              <form onSubmit={handleForgotEmailSubmit} className="space-y-4">
                <div>
                  <input
                    type="email"
                    value={email}
                    onChange={(e) => setEmail(e.target.value)}
                    className="w-full bg-background/70 border border-border rounded-lg px-4 py-2.5 text-sm text-white focus:outline-none focus:border-primary transition-all"
                    placeholder="name@nitechspark.com"
                    required
                  />
                </div>
                <button
                  type="submit"
                  disabled={isLoading}
                  className="w-full bg-primary hover:bg-primary/90 text-white font-semibold py-2.5 rounded-lg text-sm transition-all"
                >
                  {isLoading ? 'Sending...' : 'Send OTP'}
                </button>
                <button type="button" onClick={() => setViewState('login')} className="w-full py-2 text-sm text-muted hover:text-white transition-colors flex items-center justify-center gap-2">
                  <ArrowLeft size={14} /> Back to Login
                </button>
              </form>
            </div>
          )}

          {viewState === 'forgot-otp' && (
            <div className="animate-in slide-in-from-right-4 fade-in duration-200">
              <div className="text-center mb-6">
                <h2 className="text-lg font-semibold text-white">Enter OTP</h2>
                <p className="text-xs text-muted mt-1">We sent a verification code to {email}</p>
              </div>

              <form onSubmit={handleForgotOtpSubmit} className="space-y-4">
                <div>
                  <input
                    type="text"
                    value={otp}
                    onChange={(e) => setOtp(e.target.value)}
                    className="w-full bg-background/70 border border-border rounded-lg px-4 py-3 text-center text-xl tracking-widest text-white placeholder-muted/30 focus:outline-none focus:border-primary transition-all"
                    placeholder="0000"
                    maxLength={4}
                    required
                  />
                  <p className="text-[10px] text-muted text-center mt-2">Try entering "0000" to verify.</p>
                </div>
                <button
                  type="submit"
                  disabled={isLoading || otp.length < 4}
                  className="w-full bg-primary hover:bg-primary/90 text-white font-semibold py-2.5 rounded-lg text-sm transition-all"
                >
                  {isLoading ? 'Verifying...' : 'Verify OTP'}
                </button>
                <button type="button" onClick={() => { setViewState('forgot-email'); setOtp(''); }} className="w-full py-2 text-sm text-muted hover:text-white transition-colors">
                  Resend Code
                </button>
              </form>
            </div>
          )}

          {viewState === 'forgot-reset' && (
            <div className="animate-in slide-in-from-right-4 fade-in duration-200">
              <div className="text-center mb-6">
                <h2 className="text-lg font-semibold text-white">Create New Password</h2>
                <p className="text-xs text-muted mt-1">Please enter your new password below.</p>
              </div>

              <form onSubmit={handleResetPasswordSubmit} className="space-y-4">
                <div>
                  <label className="block text-xs font-medium text-muted mb-1.5 uppercase tracking-wider">New Password</label>
                  <input
                    type="password"
                    value={newPassword}
                    onChange={(e) => setNewPassword(e.target.value)}
                    className="w-full bg-background/70 border border-border rounded-lg px-4 py-2.5 text-sm text-white focus:outline-none focus:border-primary transition-all"
                    placeholder="••••••••"
                    required
                  />
                </div>
                <button
                  type="submit"
                  disabled={isLoading || newPassword.length < 6}
                  className="w-full bg-primary hover:bg-primary/90 text-white font-semibold py-2.5 rounded-lg text-sm transition-all"
                >
                  {isLoading ? 'Resetting...' : 'Confirm Reset'}
                </button>
              </form>
            </div>
          )}

          {/* Hint for dev */}
          {viewState === 'login' && (
             <div className="mt-5 pt-4 border-t border-border/40">
               <p className="text-[10px] text-muted/40 text-center">
                 Try: admin · orgadmin · analyst · infra · employee — pwd: <span className="font-mono">nexus2024</span><br/>
                 (admin has MFA enabled: use 123456)
               </p>
             </div>
          )}
        </div>
      </div>
    </div>
  );
};

export default Login;
