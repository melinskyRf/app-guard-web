import { Application, ListType } from '@/types/application';
import { ApplicationCard } from './ApplicationCard';
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';
import { ShieldCheck, ShieldX } from 'lucide-react';

interface ApplicationListProps {
  applications: Application[];
  listType: ListType;
  onRemove: (listType: ListType, id: string) => void;
  onMove: (listType: ListType, id: string) => void;
}

export function ApplicationList({ applications, listType, onRemove, onMove }: ApplicationListProps) {
  const isWhitelist = listType === 'whitelist';
  
  return (
    <Card className={`flex-1 ${isWhitelist ? 'border-chart-2/30' : 'border-destructive/30'}`}>
      <CardHeader className="pb-4">
        <CardTitle className="flex items-center gap-3">
          {isWhitelist ? (
            <div className="p-2 rounded-lg bg-chart-2/20">
              <ShieldCheck className="h-6 w-6 text-chart-2" />
            </div>
          ) : (
            <div className="p-2 rounded-lg bg-destructive/20">
              <ShieldX className="h-6 w-6 text-destructive" />
            </div>
          )}
          <div>
            <span className="text-xl">{isWhitelist ? 'Whitelist' : 'Blacklist'}</span>
            <p className="text-sm font-normal text-muted-foreground">
              {applications.length} {applications.length === 1 ? 'aplicação' : 'aplicações'}
            </p>
          </div>
        </CardTitle>
      </CardHeader>
      <CardContent className="space-y-3">
        {applications.length === 0 ? (
          <p className="text-center text-muted-foreground py-8">
            Nenhuma aplicação na lista
          </p>
        ) : (
          applications.map(app => (
            <ApplicationCard
              key={app.id}
              app={app}
              listType={listType}
              onRemove={(id) => onRemove(listType, id)}
              onMove={(id) => onMove(listType, id)}
            />
          ))
        )}
      </CardContent>
    </Card>
  );
}
