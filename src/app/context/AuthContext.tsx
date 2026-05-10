import { createContext, useContext, useState, ReactNode } from 'react';

interface User {
  id: string;
  nom: string;
  prenom: string;
  email: string;
  telephone: string;
  role: 'agriculteur' | 'technicien' | 'admin';
  adresse?: string;
  region?: string;
  avatar?: string;
}

interface AuthContextType {
  user: User | null;
  login: (email: string, password: string, role: string) => void;
  register: (userData: Partial<User>) => void;
  logout: () => void;
}

const AuthContext = createContext<AuthContextType | undefined>(undefined);

export function AuthProvider({ children }: { children: ReactNode }) {
  const [user, setUser] = useState<User | null>(null);

  const login = (email: string, password: string, role: string) => {
    // Mock login
    setUser({
      id: '1',
      nom: 'Dupont',
      prenom: 'Jean',
      email,
      telephone: '+33 6 12 34 56 78',
      role: role as 'agriculteur' | 'technicien' | 'admin',
      adresse: '123 Rue de la Ferme',
      region: 'Provence-Alpes-Côte d\'Azur',
    });
  };

  const register = (userData: Partial<User>) => {
    setUser({
      id: Date.now().toString(),
      nom: userData.nom || '',
      prenom: userData.prenom || '',
      email: userData.email || '',
      telephone: userData.telephone || '',
      role: userData.role || 'agriculteur',
      adresse: userData.adresse,
      region: userData.region,
    });
  };

  const logout = () => {
    setUser(null);
  };

  return (
    <AuthContext.Provider value={{ user, login, register, logout }}>
      {children}
    </AuthContext.Provider>
  );
}

export function useAuth() {
  const context = useContext(AuthContext);
  if (context === undefined) {
    throw new Error('useAuth must be used within an AuthProvider');
  }
  return context;
}
