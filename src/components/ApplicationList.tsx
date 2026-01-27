import { Application } from '@/types/application';
import { ApplicationCard } from './ApplicationCard';
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';
import { ShieldX } from 'lucide-react';

interface ApplicationListProps {
  applications: Application[];
  onRemove: (id: string) => void;
}

export function ApplicationList({ applications, onRemove }: ApplicationListProps) {
  return (
    <Card className="border-destructive/30">
      <CardHeader className="pb-4">
        <CardTitle className="flex items-center gap-3">
          <div className="p-2 rounded-lg bg-destructive/20">
            <ShieldX className="h-6 w-6 text-destructive" />
          </div>
          <div>
            <span className="text-xl">Blacklist</span>
            <p className="text-sm font-normal text-muted-foreground">
              {applications.length} {applications.length === 1 ? 'processo' : 'processos'}
            </p>
          </div>
        </CardTitle>
      </CardHeader>
      <CardContent className="space-y-3">
        {applications.length === 0 ? (
          <p className="text-center text-muted-foreground py-8">
            Nenhum processo na lista
          </p>
        ) : (
          applications.map(app => (
            <ApplicationCard
              key={app.id}
              app={app}
              onRemove={onRemove}
            />
          ))
        )}
      </CardContent>
    </Card>
  );
}
