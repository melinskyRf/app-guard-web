import { useState } from 'react';
import { ListType } from '@/types/application';
import { Button } from '@/components/ui/button';
import { Input } from '@/components/ui/input';
import { Label } from '@/components/ui/label';
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from '@/components/ui/select';
import { Plus, FolderOpen } from 'lucide-react';
import { toast } from 'sonner';

interface AddApplicationFormProps {
  onAdd: (listType: ListType, name: string, path: string) => void;
}

export function AddApplicationForm({ onAdd }: AddApplicationFormProps) {
  const [name, setName] = useState('');
  const [path, setPath] = useState('');
  const [listType, setListType] = useState<ListType>('whitelist');

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    
    if (!name.trim() || !path.trim()) {
      toast.error('Preencha todos os campos');
      return;
    }

    onAdd(listType, name.trim(), path.trim());
    setName('');
    setPath('');
    toast.success(`Aplicação adicionada à ${listType === 'whitelist' ? 'Whitelist' : 'Blacklist'}`);
  };

  return (
    <Card>
      <CardHeader>
        <CardTitle className="flex items-center gap-2">
          <FolderOpen className="h-5 w-5" />
          Adicionar Aplicação
        </CardTitle>
      </CardHeader>
      <CardContent>
        <form onSubmit={handleSubmit} className="space-y-4">
          <div className="grid gap-4 md:grid-cols-2 lg:grid-cols-4">
            <div className="space-y-2">
              <Label htmlFor="name">Nome do Executável</Label>
              <Input
                id="name"
                placeholder="exemplo.exe"
                value={name}
                onChange={(e) => setName(e.target.value)}
                className="font-mono"
              />
            </div>
            
            <div className="space-y-2 lg:col-span-2">
              <Label htmlFor="path">Caminho Completo</Label>
              <Input
                id="path"
                placeholder="C:\Program Files\App\exemplo.exe"
                value={path}
                onChange={(e) => setPath(e.target.value)}
                className="font-mono"
              />
            </div>
            
            <div className="space-y-2">
              <Label htmlFor="list">Adicionar à Lista</Label>
              <Select value={listType} onValueChange={(v) => setListType(v as ListType)}>
                <SelectTrigger id="list">
                  <SelectValue />
                </SelectTrigger>
                <SelectContent>
                  <SelectItem value="whitelist">Whitelist</SelectItem>
                  <SelectItem value="blacklist">Blacklist</SelectItem>
                </SelectContent>
              </Select>
            </div>
          </div>
          
          <Button type="submit" className="w-full md:w-auto">
            <Plus className="h-4 w-4 mr-2" />
            Adicionar Aplicação
          </Button>
        </form>
      </CardContent>
    </Card>
  );
}
