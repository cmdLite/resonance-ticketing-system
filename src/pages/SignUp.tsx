import React from 'react';
import { Link, useNavigate } from 'react-router-dom';
import { UserPlus, Mail, Lock, User, ArrowRight } from 'lucide-react';
import { Button } from '../components/ui/Button';
import { Input } from '../components/ui/Input';
import { Card } from '../components/ui/Card';
import { useAuth } from '../context/AuthContext';

export const SignUp: React.FC = () => {
  const [name, setName] = React.useState('');
  const [email, setEmail] = React.useState('');
  const [password, setPassword] = React.useState('');
  const { login, isLoading } = useAuth();
  const navigate = useNavigate();

  const handleSignUp = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!email || !password) return;
    
    try {
      // For demo, sign up just logs you in
      await login(email, password);
      navigate('/profile');
    } catch (error) {
      console.error("Signup failed", error);
    }
  };
  return (
    <div className="min-h-[80vh] flex items-center justify-center px-4 py-12">
      <div className="absolute bottom-0 right-1/2 translate-x-1/2 w-full h-[500px] bg-secondary/10 blur-[120px] rounded-full -z-10 opacity-30"></div>
      
      <Card className="w-full max-w-md p-8 border-white/10 glass">
        <div className="text-center mb-8">
          <div className="inline-flex p-3 bg-secondary/10 rounded-2xl mb-4">
            <UserPlus className="h-6 w-6 text-secondary" />
          </div>
          <h1 className="text-3xl font-bold text-white mb-2">Create Account</h1>
          <p className="text-slate-400">Join Resonance for exclusive event access</p>
        </div>

        <form className="space-y-4" onSubmit={handleSignUp}>
          <Input 
            label="Full Name" 
            placeholder="John Doe" 
            type="text"
            value={name}
            onChange={(e) => setName(e.target.value)}
            icon={<User className="h-5 w-5" />}
            required
          />
          
          <Input 
            label="Email Address" 
            placeholder="name@example.com" 
            type="email"
            value={email}
            onChange={(e) => setEmail(e.target.value)}
            icon={<Mail className="h-5 w-5" />}
            required
          />
          
          <Input 
            label="Password" 
            placeholder="••••••••" 
            type="password"
            value={password}
            onChange={(e) => setPassword(e.target.value)}
            icon={<Lock className="h-5 w-5" />}
            required
          />

          <div className="pt-2">
            <Button 
                variant="primary" 
                className="w-full py-6 text-lg font-bold group bg-secondary hover:bg-secondary-hover border-secondary-hover"
                disabled={isLoading}
            >
              {isLoading ? (
                <div className="h-5 w-5 border-2 border-white/30 border-t-white rounded-full animate-spin"></div>
              ) : (
                <>
                  Sign Up
                  <ArrowRight className="ml-2 h-5 w-5 group-hover:translate-x-1 transition-transform" />
                </>
              )}
            </Button>
          </div>
        </form>

        <div className="mt-8 pt-8 border-t border-white/5 text-center">
          <p className="text-slate-400">
            Already have an account?{' '}
            <Link to="/login" className="text-primary hover:text-primary-hover transition-colors font-bold">
              Log In
            </Link>
          </p>
        </div>
      </Card>
    </div>
  );
};
