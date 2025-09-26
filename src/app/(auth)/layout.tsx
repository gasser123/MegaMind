const AuthLayout = ({ children }: { children: React.ReactNode }) => {
  return (
    <div className="flex justify-center min-h-screen bg-background overflow-auto">{children}</div>
  );
};

export default AuthLayout;
