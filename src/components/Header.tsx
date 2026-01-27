import { Shield, EyeOff } from 'lucide-react';
import { ThemeToggle } from './ThemeToggle';
import { Button } from '@/components/ui/button';
import { toast } from 'sonner';

export function Header() {
  const handleHideAll = () => {
    // Esta função será chamada pelo C++ via API
    toast.info('Comando enviado para o C++');
    console.log('HIDE_ALL_COMMAND'); // O C++ pode escutar este log
  };

  return (
    <header className="border-b bg-card">
      <div className="container py-6">
        <div className="flex items-center justify-between">
          <div className="flex items-center gap-4">
            <div className="p-3 rounded-xl bg-primary/10">
              <Shield className="h-8 w-8 text-primary" />
            </div>
            <div>
              <h1 className="text-2xl font-bold text-foreground">
                Application Blacklist
              </h1>
              <p className="text-muted-foreground">
                Gerencie os processos bloqueados no sistema
              </p>
            </div>
          </div>
          <div className="flex items-center gap-2">
            <Button variant="destructive" onClick={handleHideAll}>
              <EyeOff className="h-4 w-4 mr-2" />
              Invisível
            </Button>
            <ThemeToggle />
          </div>
        </div>
      </div>
    </header>
  );
}
