import { Application, ListType } from '@/types/application';
import { Button } from '@/components/ui/button';
import { Card, CardContent } from '@/components/ui/card';
import { Trash2, ArrowRightLeft } from 'lucide-react';

interface ApplicationCardProps {
  app: Application;
  listType: ListType;
  onRemove: (id: string) => void;
  onMove: (id: string) => void;
}

export function ApplicationCard({ app, listType, onRemove, onMove }: ApplicationCardProps) {
  return (
    <Card className="group transition-all duration-200 hover:shadow-md">
      <CardContent className="flex items-center justify-between p-4">
        <div className="flex-1 min-w-0">
          <h4 className="font-mono font-semibold text-foreground truncate">{app.name}</h4>
          <p className="text-sm text-muted-foreground truncate">{app.path}</p>
        </div>
        <div className="flex gap-2 ml-4 opacity-0 group-hover:opacity-100 transition-opacity">
          <Button
            variant="outline"
            size="icon"
            onClick={() => onMove(app.id)}
            title={listType === 'whitelist' ? 'Mover para Blacklist' : 'Mover para Whitelist'}
          >
            <ArrowRightLeft className="h-4 w-4" />
          </Button>
          <Button
            variant="destructive"
            size="icon"
            onClick={() => onRemove(app.id)}
            title="Remover"
          >
            <Trash2 className="h-4 w-4" />
          </Button>
        </div>
      </CardContent>
    </Card>
  );
}
