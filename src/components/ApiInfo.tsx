import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';
import { Code, Terminal } from 'lucide-react';

export function ApiInfo() {
  return (
    <Card className="border-dashed">
      <CardHeader className="pb-3">
        <CardTitle className="flex items-center gap-2 text-lg">
          <Terminal className="h-5 w-5" />
          Integração com C++
        </CardTitle>
      </CardHeader>
      <CardContent className="space-y-3">
        <p className="text-sm text-muted-foreground">
          Para integrar com seu código C++, você pode usar as seguintes APIs REST:
        </p>
        
        <div className="bg-muted p-4 rounded-lg font-mono text-sm space-y-2">
          <div className="flex items-center gap-2">
            <Code className="h-4 w-4 text-chart-2 flex-shrink-0" />
            <code className="text-foreground">GET /api/whitelist</code>
            <span className="text-muted-foreground">- Lista aplicações permitidas</span>
          </div>
          <div className="flex items-center gap-2">
            <Code className="h-4 w-4 text-chart-2 flex-shrink-0" />
            <code className="text-foreground">GET /api/blacklist</code>
            <span className="text-muted-foreground">- Lista aplicações bloqueadas</span>
          </div>
          <div className="flex items-center gap-2">
            <Code className="h-4 w-4 text-chart-2 flex-shrink-0" />
            <code className="text-foreground">POST /api/check</code>
            <span className="text-muted-foreground">- Verifica se app é permitida</span>
          </div>
        </div>
        
        <p className="text-xs text-muted-foreground">
          Use bibliotecas como libcurl ou cpp-httplib para fazer requisições HTTP no C++.
        </p>
      </CardContent>
    </Card>
  );
}
