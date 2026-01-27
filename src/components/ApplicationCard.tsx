import { Application } from '@/types/application';
import { Button } from '@/components/ui/button';
import { Card, CardContent } from '@/components/ui/card';
import { Trash2 } from 'lucide-react';

interface ApplicationCardProps {
  app: Application;
  onRemove: (id: string) => void;
}

export function ApplicationCard({ app, onRemove }: ApplicationCardProps) {
  return (
    <Card className="group transition-all duration-200 hover:shadow-md">
      <CardContent className="flex items-center justify-between p-4">
        <h4 className="font-mono font-semibold text-foreground">{app.name}</h4>
        <Button
          variant="destructive"
          size="icon"
          onClick={() => onRemove(app.id)}
          title="Remover"
          className="opacity-0 group-hover:opacity-100 transition-opacity"
        >
          <Trash2 className="h-4 w-4" />
        </Button>
      </CardContent>
    </Card>
  );
}
