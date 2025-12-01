import { useEffect, useMemo, useState } from 'react';
import { motion, AnimatePresence } from 'motion/react';
import { Eye, EyeOff, Lock, Mail, X } from 'lucide-react';
import * as Dialog from '@radix-ui/react-dialog';

export interface LoginModalProps {
  isOpen: boolean;
  onClose: () => void;
  onLoginSuccess: (email: string) => void;
}

export function LoginModal({ isOpen, onClose, onLoginSuccess }: LoginModalProps) {
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [showPassword, setShowPassword] = useState(false);
  const [error, setError] = useState<string | null>(null);
  const [isLoading, setIsLoading] = useState(false);

  const validationEmailEnding = useMemo(() => '@tetrapak.com', []);

  useEffect(() => {
    if (!isOpen) {
      setEmail('');
      setPassword('');
      setShowPassword(false);
      setError(null);
      setIsLoading(false);
    }
  }, [isOpen]);

  const handleSubmit = (event: React.FormEvent<HTMLFormElement>) => {
    event.preventDefault();
    if (isLoading) return;

    const trimmedEmail = email.trim().toLowerCase();
    if (!trimmedEmail.endsWith(validationEmailEnding)) {
      setError('Email must be a valid @tetrapak.com address');
      return;
    }

    if (password !== '1234') {
      setError('Invalid credentials');
      return;
    }

    setError(null);
    setIsLoading(true);

    setTimeout(() => {
      onLoginSuccess(trimmedEmail);
      setIsLoading(false);
    }, 600);
  };

  return (
    <Dialog.Root
      open={isOpen}
      onOpenChange={(open) => {
        if (!open) {
          onClose();
        }
      }}
    >
      <Dialog.Portal>
        <AnimatePresence>
          {isOpen && (
            <>
              <Dialog.Overlay asChild>
                <motion.div
                  className="fixed inset-0 bg-black/60 backdrop-blur-sm"
                  initial={{ opacity: 0 }}
                  animate={{ opacity: 1 }}
                  exit={{ opacity: 0 }}
                  transition={{ duration: 0.2 }}
                />
              </Dialog.Overlay>
              <Dialog.Content asChild>
                <motion.div
                  className="fixed inset-0 flex items-center justify-center px-4"
                  initial={{ opacity: 0, scale: 0.95, y: 20 }}
                  animate={{ opacity: 1, scale: 1, y: 0 }}
                  exit={{ opacity: 0, scale: 0.95, y: 20 }}
                  transition={{ duration: 0.2 }}
                >
                  <div className="w-full max-w-md rounded-3xl border border-white/10 bg-white/10 p-8 shadow-[0_20px_60px_rgba(0,0,0,0.35)] backdrop-blur-2xl">
                    <div className="flex items-center justify-between">
                      <div>
                        <Dialog.Title className="text-2xl font-semibold text-white">
                          Welcome back
                        </Dialog.Title>
                        <Dialog.Description className="text-sm text-white/70">
                          Please sign in with your @tetrapak.com email
                        </Dialog.Description>
                      </div>
                      <Dialog.Close asChild>
                        <button
                          type="button"
                          className="rounded-full border border-white/20 bg-white/10 p-2 text-white transition hover:bg-white/20"
                          aria-label="Close"
                        >
                          <X className="h-4 w-4" />
                        </button>
                      </Dialog.Close>
                    </div>

                    <form className="mt-8 space-y-6" onSubmit={handleSubmit}>
                      <div className="space-y-2">
                        <label className="text-sm font-medium text-white/80">
                          Email address
                        </label>
                        <div className="relative">
                          <Mail className="pointer-events-none absolute left-3 top-1/2 h-4 w-4 -translate-y-1/2 text-white/50" />
                          <input
                            type="email"
                            value={email}
                            onChange={(event) => setEmail(event.target.value)}
                            className="w-full rounded-2xl border border-white/15 bg-white/10 py-3 pl-10 pr-4 text-white placeholder:text-white/40 focus:border-white/30 focus:outline-none"
                            placeholder="name@tetrapak.com"
                            autoFocus
                          />
                        </div>
                      </div>

                      <div className="space-y-2">
                        <label className="text-sm font-medium text-white/80">
                          Password
                        </label>
                        <div className="relative">
                          <Lock className="pointer-events-none absolute left-3 top-1/2 h-4 w-4 -translate-y-1/2 text-white/50" />
                          <input
                            type={showPassword ? 'text' : 'password'}
                            value={password}
                            onChange={(event) => setPassword(event.target.value)}
                            className="w-full rounded-2xl border border-white/15 bg-white/10 py-3 pl-10 pr-12 text-white placeholder:text-white/40 focus:border-white/30 focus:outline-none"
                            placeholder="Enter password"
                          />
                          <button
                            type="button"
                            className="absolute right-3 top-1/2 -translate-y-1/2 rounded-full border border-white/20 bg-white/10 p-2 text-white transition hover:bg-white/20"
                            onClick={() => setShowPassword((prev) => !prev)}
                            aria-label={showPassword ? 'Hide password' : 'Show password'}
                          >
                            {showPassword ? <EyeOff className="h-4 w-4" /> : <Eye className="h-4 w-4" />}
                          </button>
                        </div>
                      </div>

                      {error && (
                        <div className="rounded-2xl border border-red-500/30 bg-red-500/10 px-4 py-2 text-sm text-red-200">
                          {error}
                        </div>
                      )}

                      <button
                        type="submit"
                        disabled={isLoading}
                        className="w-full rounded-2xl bg-[#2056AE] py-3 text-base font-semibold text-white transition-colors focus:outline-none focus:ring-2 focus:ring-white/30 hover:bg-white hover:text-[#2056AE] disabled:cursor-not-allowed disabled:bg-[#2056AE]/60 disabled:text-white/80"
                      >
                        {isLoading ? 'Signing in...' : 'Sign in'}
                      </button>
                    </form>
                  </div>
                </motion.div>
              </Dialog.Content>
            </>
          )}
        </AnimatePresence>
      </Dialog.Portal>
    </Dialog.Root>
  );
}

