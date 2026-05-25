export default function Loading() {
  return (
    <div className="flex items-center justify-center min-h-[60vh] w-full">
      <div className="flex flex-col items-center gap-4">
        <div className="w-12 h-12 border-4 border-brunch-primary/20 border-t-brunch-primary rounded-full animate-spin"></div>
        <p className="text-sm font-semibold text-brunch-primary tracking-widest uppercase animate-pulse">
          Chargement
        </p>
      </div>
    </div>
  );
}
