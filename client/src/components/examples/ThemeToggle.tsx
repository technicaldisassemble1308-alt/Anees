import ThemeToggle from '../ThemeToggle';

export default function ThemeToggleExample() {
  return (
    <div className="p-8 bg-background min-h-32 relative">
      <p className="text-foreground">Theme toggle appears in the top-right corner</p>
      <ThemeToggle />
    </div>
  );
}