import { useState, useEffect, useRef } from 'react';
import { Link } from 'react-router-dom';
import { Shield, ChevronRight, Bot, Cpu, Server, Lock, MessageSquare, X, Send, Mail, Globe } from 'lucide-react';

const LandingPage = () => {
  const [chatOpen, setChatOpen] = useState(false);
  const [messages, setMessages] = useState<{role: 'bot'|'user', text: string}[]>([
    { role: 'bot', text: 'Hi there! Welcome to NexusAI. How can I assist you today? If you need direct support, you can reach our team at nithyananthan@nitechsaprk.in' }
  ]);
  const [input, setInput] = useState('');
  const chatEndRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    if (chatEndRef.current) chatEndRef.current.scrollIntoView({ behavior: 'smooth' });
  }, [messages, chatOpen]);

  const handleSend = (e: React.FormEvent) => {
    e.preventDefault();
    if (!input.trim()) return;
    setMessages(prev => [...prev, { role: 'user', text: input }]);
    setInput('');
    setTimeout(() => {
      setMessages(prev => [...prev, { role: 'bot', text: 'Thank you for reaching out! Our team will get back to you shortly. You can also directly email nithyananthan@nitechsaprk.in for urgent matters.' }]);
    }, 1000);
  };

  const openChat = (e: React.MouseEvent) => {
    e.preventDefault();
    setChatOpen(true);
  };

  return (
    <div className="min-h-screen bg-background relative overflow-hidden flex flex-col">
      {/* Background styling */}
      <div className="absolute inset-0 login-grid-bg opacity-20" />
      <div className="absolute top-1/4 -left-1/4 w-[500px] h-[500px] bg-primary/20 rounded-full blur-3xl animate-pulse" />
      <div className="absolute bottom-1/4 -right-1/4 w-[500px] h-[500px] bg-purple-600/20 rounded-full blur-3xl animate-pulse" style={{ animationDelay: '2s' }} />

      {/* Top Nav */}
      <header className="relative z-10 flex items-center justify-between px-8 py-5 border-b border-white/5 bg-background/50 backdrop-blur-md">
        <div className="flex items-center">
          <img src="/logo.png" alt="NexusAI Logo" className="h-14 w-auto object-contain drop-shadow-[0_0_15px_rgba(99,102,241,0.5)] transition-transform hover:scale-105" />
        </div>
        
        <nav className="hidden md:flex items-center gap-8">
          <a href="#features" className="text-sm font-medium text-muted hover:text-white transition-colors">Features</a>
          <a href="#use-cases" className="text-sm font-medium text-muted hover:text-white transition-colors">Use Cases</a>
          <a href="#security" className="text-sm font-medium text-muted hover:text-white transition-colors">Security</a>
          <a href="#contact" className="text-sm font-medium text-muted hover:text-white transition-colors">Contact</a>
        </nav>

        <Link
          to="/login"
          className="px-6 py-2.5 text-sm font-bold bg-primary hover:bg-primary/90 text-white rounded-lg transition-all flex items-center gap-2 shadow-lg shadow-primary/30"
        >
          Login <ChevronRight size={16} />
        </Link>
      </header>

      {/* Hero Section */}
      <main className="relative z-10 flex-1 flex flex-col items-center px-4 pt-20 pb-32 text-center">
        <div className="inline-flex items-center gap-2 px-3 py-1.5 rounded-full bg-primary/10 border border-primary/20 text-primary text-xs font-medium mb-8">
          <span className="w-2 h-2 rounded-full bg-primary animate-pulse" />
          Enterprise AI Platform v2.0
        </div>
        
        <h1 className="text-5xl md:text-7xl font-extrabold text-white tracking-tight max-w-4xl leading-tight mb-6 drop-shadow-2xl">
          The ultimate control plane for your <span className="text-transparent bg-clip-text bg-gradient-to-r from-primary to-purple-400 drop-shadow-[0_0_30px_rgba(168,85,247,0.4)]">AI infrastructure</span>
        </h1>
        
        <p className="text-lg md:text-xl text-muted max-w-2xl mb-12">
          NexusAI gives your enterprise complete visibility, governance, and control over all deployed AI models, agents, and MCP servers in one unified dashboard.
        </p>

        <div className="flex items-center gap-5 mb-20">
          <Link
            to="/login"
            className="px-8 py-4 bg-gradient-to-r from-primary to-blue-600 hover:from-blue-500 hover:to-primary text-white font-bold rounded-full shadow-lg shadow-primary/30 transition-all flex items-center gap-2 hover:scale-105 text-lg"
          >
            Access Control Plane <Lock size={18} />
          </Link>
          <button
            onClick={openChat}
            className="px-8 py-4 bg-white/5 hover:bg-white/10 text-white font-bold border border-white/10 rounded-full transition-all text-lg"
          >
            Learn More
          </button>
        </div>

        {/* Dashboard Preview / Illustration Placeholder */}
        <div className="w-full max-w-5xl rounded-2xl border border-white/10 bg-surface/50 backdrop-blur-sm shadow-2xl p-2 relative overflow-hidden group">
          <div className="absolute inset-0 bg-gradient-to-t from-background via-transparent to-transparent z-10 pointer-events-none" />
          <img src="/dashboard-mockup.png" alt="NexusAI Dashboard" className="w-full h-auto rounded-xl border border-white/5 shadow-2xl transition-transform duration-700 group-hover:scale-[1.02]" />
        </div>
      </main>

      {/* Feature Highlights */}
      <section id="features" className="relative z-10 px-8 py-24 bg-black/40 border-t border-white/5">
        <div className="max-w-6xl mx-auto">
          <div className="text-center mb-16">
            <h2 className="text-3xl font-bold text-white mb-4">Unique Enterprise Features</h2>
            <p className="text-muted">Built specifically for large-scale AI deployment and governance.</p>
          </div>
          
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
            <div className="bg-surface/60 border border-border/50 p-6 rounded-2xl backdrop-blur-md hover:bg-surface/80 transition-colors">
              <div className="w-12 h-12 bg-primary/10 rounded-xl flex items-center justify-center mb-5 border border-primary/20">
                <Cpu className="text-primary" size={24} />
              </div>
              <h3 className="text-lg font-semibold text-white mb-2">AI Models</h3>
              <p className="text-sm text-muted">Centralized registry for all LLMs and proprietary models across your organization.</p>
            </div>
            
            <div className="bg-surface/60 border border-border/50 p-6 rounded-2xl backdrop-blur-md hover:bg-surface/80 transition-colors">
              <div className="w-12 h-12 bg-purple-500/10 rounded-xl flex items-center justify-center mb-5 border border-purple-500/20">
                <Server className="text-purple-400" size={24} />
              </div>
              <h3 className="text-lg font-semibold text-white mb-2">MCP Servers</h3>
              <p className="text-sm text-muted">Manage Model Context Protocol servers securely behind your firewall.</p>
            </div>
            
            <div className="bg-surface/60 border border-border/50 p-6 rounded-2xl backdrop-blur-md hover:bg-surface/80 transition-colors">
              <div className="w-12 h-12 bg-accent/10 rounded-xl flex items-center justify-center mb-5 border border-accent/20">
                <Bot className="text-accent" size={24} />
              </div>
              <h3 className="text-lg font-semibold text-white mb-2">Autonomous Agents</h3>
              <p className="text-sm text-muted">Track AI agents running in production and monitor their live status and risks.</p>
            </div>

            <div className="bg-surface/60 border border-border/50 p-6 rounded-2xl backdrop-blur-md hover:bg-surface/80 transition-colors">
              <div className="w-12 h-12 bg-warning/10 rounded-xl flex items-center justify-center mb-5 border border-warning/20">
                <Shield className="text-warning" size={24} />
              </div>
              <h3 className="text-lg font-semibold text-white mb-2">Security & Cost</h3>
              <p className="text-sm text-muted">Comprehensive cost analysis and security governance tailored for AI infrastructure.</p>
            </div>
          </div>
        </div>
      </section>

      {/* Use Cases */}
      <section id="use-cases" className="relative z-10 px-8 py-24 bg-background">
        <div className="max-w-6xl mx-auto">
          <div className="text-center mb-16">
            <h2 className="text-3xl font-bold text-white mb-4">How NexusAI Helps Your Enterprise</h2>
            <p className="text-muted max-w-2xl mx-auto">Discover how leading organizations are leveraging our control plane to solve complex AI infrastructure challenges.</p>
          </div>
          
          <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
            <div className="bg-surface border border-border p-8 rounded-2xl transition-transform hover:-translate-y-2">
              <h3 className="text-xl font-bold text-white mb-3 flex items-center gap-2">
                <div className="w-2 h-2 rounded-full bg-primary" /> Cost Optimization
              </h3>
              <p className="text-muted leading-relaxed">
                Stop unexpected cloud bills from rogue AI agents. NexusAI provides granular cost tracking per model and sets hard limits that automatically pause runaway processes, saving enterprises up to 40% on AI compute.
              </p>
            </div>
            <div className="bg-surface border border-border p-8 rounded-2xl transition-transform hover:-translate-y-2">
              <h3 className="text-xl font-bold text-white mb-3 flex items-center gap-2">
                <div className="w-2 h-2 rounded-full bg-purple-500" /> Security & Compliance
              </h3>
              <p className="text-muted leading-relaxed">
                Ensure sensitive data never leaves your network. With strict Role-Based Access Control and real-time vulnerability scanning, NexusAI keeps your proprietary data models secure and compliant with enterprise standards.
              </p>
            </div>
            <div className="bg-surface border border-border p-8 rounded-2xl transition-transform hover:-translate-y-2">
              <h3 className="text-xl font-bold text-white mb-3 flex items-center gap-2">
                <div className="w-2 h-2 rounded-full bg-accent" /> Centralized Discovery
              </h3>
              <p className="text-muted leading-relaxed">
                Eliminate shadow AI. Instantly discover, catalog, and monitor every AI agent, model, and MCP server running across different departments and cloud environments in a single unified dashboard.
              </p>
            </div>
          </div>
        </div>
      </section>

      {/* Security Section */}
      <section id="security" className="relative z-10 px-8 py-24 bg-black/40 border-t border-white/5">
        <div className="max-w-6xl mx-auto flex flex-col md:flex-row items-center gap-16">
          <div className="flex-1">
            <h2 className="text-3xl font-bold text-white mb-6">Enterprise-Grade Security Built-In</h2>
            <p className="text-muted text-lg mb-8 leading-relaxed">
              When you adopt NexusAI, you get a fortress for your AI infrastructure. We guarantee that your proprietary models and sensitive data are strictly protected.
            </p>
            <ul className="space-y-6">
              <li className="flex items-start gap-4">
                <div className="w-10 h-10 rounded-xl bg-primary/10 flex items-center justify-center flex-shrink-0 border border-primary/20"><Lock size={18} className="text-primary" /></div>
                <div>
                  <h4 className="text-white font-semibold text-lg">Zero-Trust Architecture</h4>
                  <p className="text-sm text-muted leading-relaxed mt-1">All MCP servers and agents are authenticated and strictly governed by granular Role-Based Access Control (RBAC).</p>
                </div>
              </li>
              <li className="flex items-start gap-4">
                <div className="w-10 h-10 rounded-xl bg-warning/10 flex items-center justify-center flex-shrink-0 border border-warning/20"><Shield size={18} className="text-warning" /></div>
                <div>
                  <h4 className="text-white font-semibold text-lg">Real-Time Threat Detection</h4>
                  <p className="text-sm text-muted leading-relaxed mt-1">Continuous scanning of model inputs and outputs for prompt injection, data exfiltration, and toxicity.</p>
                </div>
              </li>
              <li className="flex items-start gap-4">
                <div className="w-10 h-10 rounded-xl bg-accent/10 flex items-center justify-center flex-shrink-0 border border-accent/20"><Server size={18} className="text-accent" /></div>
                <div>
                  <h4 className="text-white font-semibold text-lg">Data Privacy & Localization</h4>
                  <p className="text-sm text-muted leading-relaxed mt-1">Deploy entirely within your own VPC. NexusAI never sends your internal data to external servers without explicit policy approval.</p>
                </div>
              </li>
            </ul>
          </div>
          <div className="flex-1 w-full relative">
            <div className="absolute inset-0 bg-gradient-to-tr from-primary/20 to-purple-500/20 blur-[80px] rounded-full" />
            <div className="relative bg-surface/80 border border-white/10 rounded-3xl p-8 shadow-2xl backdrop-blur-md">
              <div className="flex items-center gap-4 mb-6 pb-6 border-b border-white/5">
                <div className="w-14 h-14 rounded-2xl bg-green-500/10 flex items-center justify-center border border-green-500/20">
                  <Shield size={28} className="text-green-500" />
                </div>
                <div>
                  <h3 className="text-white font-bold text-xl">System Security Posture</h3>
                  <p className="text-green-400 text-sm flex items-center gap-1.5 mt-1"><span className="w-2 h-2 rounded-full bg-green-500 animate-pulse" /> All Systems Secure</p>
                </div>
              </div>
              <div className="space-y-5">
                <div className="flex justify-between items-center text-sm">
                  <span className="text-muted">Active Firewalls</span>
                  <span className="text-white font-medium px-3 py-1 bg-white/5 rounded-full border border-white/10">Enabled (14 rules)</span>
                </div>
                <div className="flex justify-between items-center text-sm">
                  <span className="text-muted">Data Encryption</span>
                  <span className="text-white font-medium px-3 py-1 bg-white/5 rounded-full border border-white/10">AES-256</span>
                </div>
                <div className="flex justify-between items-center text-sm">
                  <span className="text-muted">Compliance Standards</span>
                  <span className="text-white font-medium px-3 py-1 bg-white/5 rounded-full border border-white/10">SOC2, HIPAA</span>
                </div>
                <div className="flex justify-between items-center text-sm">
                  <span className="text-muted">Blocked Threats (24h)</span>
                  <span className="text-warning font-medium px-3 py-1 bg-warning/10 rounded-full border border-warning/20">1,402 attempts</span>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Contact Section */}
      <section id="contact" className="relative z-10 px-8 py-24 bg-background">
        <div className="max-w-4xl mx-auto text-center">
          <div className="inline-flex items-center justify-center p-3 rounded-full bg-primary/10 mb-6">
            <Mail className="text-primary" size={28} />
          </div>
          <h2 className="text-3xl md:text-4xl font-bold text-white mb-6">Ready to Secure Your Enterprise?</h2>
          <p className="text-muted text-lg mb-12 max-w-2xl mx-auto leading-relaxed">
            Reach out to our team to schedule a demo or discuss your specific AI infrastructure and security needs.
          </p>
          
          <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
            <a 
              href="mailto:nithyananthan@nitechsaprk.in" 
              className="bg-surface/50 border border-border p-8 rounded-2xl flex flex-col items-center justify-center gap-4 transition-all hover:bg-surface/80 hover:border-primary/50 group backdrop-blur-sm"
            >
              <div className="h-10 flex items-center justify-center group-hover:scale-110 transition-transform duration-300">
                <img src="/email_icon.png" alt="Email Support Icon" className="h-10 w-auto object-contain max-w-full drop-shadow-[0_0_10px_rgba(59,130,246,0.4)]" />
              </div>
              <div className="text-center mt-2">
                <h3 className="text-lg font-bold text-white mb-1">Email Support</h3>
                <p className="text-primary font-medium text-sm">nithyananthan@nitechsaprk.in</p>
              </div>
            </a>

            <a 
              href="https://nitechsaprk.in" 
              target="_blank" 
              rel="noopener noreferrer"
              className="bg-surface/50 border border-border p-8 rounded-2xl flex flex-col items-center justify-center gap-4 transition-all hover:bg-surface/80 hover:border-purple-500/50 group backdrop-blur-sm"
            >
              <div className="h-10 flex items-center justify-center group-hover:scale-110 transition-transform duration-300">
                <img src="/nitechspark_logo.png" alt="Nitechspark Logo" className="h-10 w-auto object-contain max-w-full drop-shadow-[0_0_10px_rgba(255,255,255,0.1)]" />
              </div>
              <div className="text-center">
                <h3 className="text-lg font-bold text-white mb-1 mt-2">Visit Nitechspark</h3>
                <p className="text-purple-400 font-medium text-sm">nitechsaprk.in</p>
              </div>
            </a>

            <a 
              href="https://nskgroups.website" 
              target="_blank" 
              rel="noopener noreferrer"
              className="bg-surface/50 border border-border p-8 rounded-2xl flex flex-col items-center justify-center gap-4 transition-all hover:bg-surface/80 hover:border-accent/50 group backdrop-blur-sm"
            >
              <div className="h-10 flex items-center justify-center group-hover:scale-110 transition-transform duration-300">
                <img src="/nsk_logo.png" alt="NSK Groups Logo" className="h-10 w-auto object-contain max-w-full drop-shadow-[0_0_10px_rgba(255,255,255,0.1)]" />
              </div>
              <div className="text-center mt-2">
                <h3 className="text-lg font-bold text-white mb-1">NSK Groups</h3>
                <p className="text-accent font-medium text-sm">Parent Company</p>
              </div>
            </a>
          </div>
        </div>
      </section>

      {/* Footer */}
      <footer className="relative z-10 py-8 text-center border-t border-white/5 bg-background">
        <p className="text-sm text-muted/60 mb-2">© 2025 Nitechspark. All rights reserved.</p>
        <p className="text-xs text-muted/40">Secured by Enterprise Auth</p>
      </footer>

      {/* Floating Chatbot Button */}
      {!chatOpen && (
        <button
          onClick={() => setChatOpen(true)}
          className="fixed bottom-6 right-6 z-50 w-14 h-14 bg-primary hover:bg-primary/90 text-white rounded-full shadow-2xl flex items-center justify-center transition-transform hover:scale-110"
        >
          <MessageSquare size={24} />
        </button>
      )}

      {/* Chatbot Window */}
      {chatOpen && (
        <div className="fixed bottom-6 right-6 z-50 w-80 bg-surface border border-border rounded-2xl shadow-2xl flex flex-col overflow-hidden animate-in slide-in-from-bottom-5">
          <div className="bg-primary px-4 py-3 flex items-center justify-between">
            <div className="flex items-center gap-2">
              <Bot size={18} className="text-white" />
              <span className="font-semibold text-white text-sm">Nexus Assistant</span>
            </div>
            <button onClick={() => setChatOpen(false)} className="text-white/70 hover:text-white transition-colors">
              <X size={18} />
            </button>
          </div>
          
          <div className="flex-1 h-80 overflow-y-auto p-4 space-y-4 bg-background/50">
            {messages.map((msg, i) => (
              <div key={i} className={`flex ${msg.role === 'user' ? 'justify-end' : 'justify-start'}`}>
                <div className={`max-w-[85%] rounded-2xl px-4 py-2 text-sm ${
                  msg.role === 'user' 
                    ? 'bg-primary text-white rounded-tr-sm' 
                    : 'bg-surface border border-border text-white rounded-tl-sm'
                }`}>
                  {msg.text}
                </div>
              </div>
            ))}
            <div ref={chatEndRef} />
          </div>

          <form onSubmit={handleSend} className="p-3 bg-surface border-t border-border flex items-center gap-2">
            <input
              type="text"
              value={input}
              onChange={e => setInput(e.target.value)}
              placeholder="Type your message..."
              className="flex-1 bg-background border border-border rounded-full px-4 py-2 text-sm text-white focus:outline-none focus:border-primary transition-colors"
            />
            <button
              type="submit"
              disabled={!input.trim()}
              className="w-9 h-9 rounded-full bg-primary hover:bg-primary/90 text-white flex items-center justify-center disabled:opacity-50 transition-colors"
            >
              <Send size={14} className="-ml-0.5" />
            </button>
          </form>
        </div>
      )}
    </div>
  );
};

export default LandingPage;
