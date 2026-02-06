export function AppContainer({ children }: { children: React.ReactNode }) {
  return (
    <main className="flex justify-center px-6">
      <div className="w-full max-w-[540px] mt-[150px]  space-y-6">
        {children}
      </div>
    </main>
  );
}
