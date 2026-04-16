import React from 'react';
import { Link, useNavigate } from 'react-router-dom';
import { LogIn, Mail, Lock, ArrowRight } from 'lucide-react';
import { Button } from '../components/ui/Button';
import { Input } from '../components/ui/Input';
import { Card } from '../components/ui/Card';
import { useAuth } from '../context/AuthContext';

export const Login: React.FC = () => {
  const [email, setEmail] = React.useState('');
  const [password, setPassword] = React.useState('');
  const { login, isLoading } = useAuth();
  const navigate = useNavigate();

  const handleLogin = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!email || !password) return;
    
    try {
      await login(email, password);
      navigate('/profile');
    } catch (error) {
      console.error("Login failed", error);
    }
  };

  const fillDemo = () => {
    setEmail('demo@resonance.com');
    setPassword('demo123');
  };

  return (
    <div className="min-h-[80vh] flex items-center justify-center px-4 py-12">
      <div className="absolute top-0 left-1/2 -translate-x-1/2 w-full h-[500px] bg-primary/10 blur-[120px] rounded-full -z-10 opacity-30"></div>
      
      <Card className="w-full max-w-md p-8 border-white/10 glass">
        <div className="text-center mb-8">
          <div className="inline-flex p-3 bg-primary/10 rounded-2xl mb-4">
            <LogIn className="h-6 w-6 text-primary" />
          </div>
          <h1 className="text-3xl font-bold text-white mb-2">Welcome Back</h1>
          <p className="text-slate-400">Enter your credentials to access your account</p>
        </div>

        <form className="space-y-6" onSubmit={handleLogin}>
          <Input 
            label="Email Address" 
            placeholder="name@example.com" 
            type="email"
            value={email}
            onChange={(e) => setEmail(e.target.value)}
            icon={<Mail className="h-5 w-5" />}
            required
          />
          
          <div className="space-y-1">
            <Input 
              label="Password" 
              placeholder="••••••••" 
              type="password"
              value={password}
              onChange={(e) => setPassword(e.target.value)}
              icon={<Lock className="h-5 w-5" />}
              required
            />
            <div className="flex justify-end">
              <button type="button" className="text-sm text-primary hover:text-primary-hover transition-colors font-medium">
                Forgot password?
              </button>
            </div>
          </div>

          <Button 
            variant="primary" 
            className="w-full py-6 text-lg font-bold group"
            disabled={isLoading}
          >
            {isLoading ? (
              <div className="h-5 w-5 border-2 border-white/30 border-t-white rounded-full animate-spin"></div>
            ) : (
              <>
                Log In
                <ArrowRight className="ml-2 h-5 w-5 group-hover:translate-x-1 transition-transform" />
              </>
            )}
          </Button>
        </form>

        <button 
          onClick={fillDemo}
          className="w-full mt-8 p-4 rounded-xl bg-primary/5 border border-primary/10 text-center hover:bg-primary/10 transition-colors cursor-pointer group"
        >
          <p className="text-xs font-bold text-primary uppercase tracking-widest mb-2 group-hover:scale-110 transition-transform">Quick Demo Access</p>
          <div className="flex flex-col gap-1 text-sm">
            <p className="text-slate-300">Email: <span className="text-white font-mono">demo@resonance.com</span></p>
            <p className="text-slate-300">Password: <span className="text-white font-mono">demo123</span></p>
          </div>
        </button>

        <div className="mt-8 pt-8 border-t border-white/5 text-center">
          <p className="text-slate-400">
            Don't have an account?{' '}
            <Link to="/signup" className="text-primary hover:text-primary-hover transition-colors font-bold">
              Sign Up
            </Link>
          </p>
        </div>
      </Card>
    </div>
  );
};
