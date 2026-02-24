import { createContext, useState, useEffect, ReactNode } from 'react';

type UserRole = 'Requester' | 'Approver' | 'Inventory Manager' | null;

interface AuthContextType {
  userRole: UserRole;
  login: (username: string, password: string) => void;
  logout: () => void;
}

export const AuthContext = createContext<AuthContextType>({
  userRole: null,
  login: () => {},
  logout: () => {},
});

export function AuthProvider({ children }: { children: ReactNode }) {
  const [userRole, setUserRole] = useState<UserRole>(null);

  useEffect(() => {
    // Check for stored user role on initial load
    const storedRole = localStorage.getItem('userRole') as UserRole;
    if (storedRole) {
      setUserRole(storedRole);
    }
  }, []);

  const login = async (username: string, password: string) => {
    try {
      const response = await fetch('/api/login', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ username, password }),
      });
      const data = await response.json();
      if (data.success) {
        setUserRole(data.role);
        localStorage.setItem('userRole', data.role);
        alert(`ورود موفقیت‌آمیز! نقش شما: ${data.role}`);
      } else {
        alert(data.message || 'نام کاربری یا رمز عبور اشتباه است.');
      }
    } catch (error) {
      console.error('Login error:', error);
      alert('خطا در برقراری ارتباط با سرور.');
    }
  };

  const logout = () => {
    setUserRole(null);
    localStorage.removeItem('userRole');
    alert('شما از سیستم خارج شدید.');
  };

  return (
    <AuthContext.Provider value={{ userRole, login, logout }}>
      {children}
    </AuthContext.Provider>
  );
}
