import React, { createContext, useContext, useState } from 'react';
import { User, FamilyMember, FamilyMemberType } from '../types';
import { currentUser, familyMembers } from '../data';

interface AuthContextType {
  user: User;
  familyMembers: FamilyMember[];
  selectedFamilyMember: FamilyMember;
  setSelectedFamilyMember: (member: FamilyMember) => void;
  selectFamilyMemberByType: (type: FamilyMemberType) => void;
  isLoggedIn: boolean;
}

const AuthContext = createContext<AuthContextType | undefined>(undefined);

export const AuthProvider: React.FC<{ children: React.ReactNode }> = ({ children }) => {
  const [user] = useState<User>(currentUser);
  const [members] = useState<FamilyMember[]>(familyMembers);
  const [selectedFamilyMember, setSelectedFamilyMember] = useState<FamilyMember>(
    familyMembers.find(m => m.type === 'self') || familyMembers[0]
  );

  const selectFamilyMemberByType = (type: FamilyMemberType) => {
    const member = members.find(m => m.type === type);
    if (member) {
      setSelectedFamilyMember(member);
    }
  };

  const value: AuthContextType = {
    user,
    familyMembers: members,
    selectedFamilyMember,
    setSelectedFamilyMember,
    selectFamilyMemberByType,
    isLoggedIn: true, // Always logged in for dummy data
  };

  return (
    <AuthContext.Provider value={value}>
      {children}
    </AuthContext.Provider>
  );
};

export const useAuth = (): AuthContextType => {
  const context = useContext(AuthContext);
  if (!context) {
    throw new Error('useAuth must be used within an AuthProvider');
  }
  return context;
};
