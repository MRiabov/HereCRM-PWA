import React from 'react';
export const useAuth = () => ({ userId: 'user-1' });
export const useUser = () => ({
  user: {
    publicMetadata: { business_id: 1, role: 'owner' },
  },
});
export const ClerkProvider = ({ children }) => <>{children}</>;
