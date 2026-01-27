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
  onAdd: (listType: ListType, name: string) => void;
}

export function AddApplicationForm({ onAdd }: AddApplicationFormProps) {
  const [name, setName] = useState('');
  const [listType, setListType] = useState<ListType>('whitelist');

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    
    if (!name.trim()) {
      toast.error('Preencha o nome do processo');
      return;
    }

    onAdd(listType, name.trim());
    setName('');
    toast.success(`Processo adicionado à ${listType === 'whitelist' ? 'Whitelist' : 'Blacklist'}`);
  };

  return (
    <Card>
      <CardHeader>
        <CardTitle className="flex items-center gap-2">
          <FolderOpen className="h-5 w-5" />
          Adicionar Processo
        </CardTitle>
      </CardHeader>
      <CardContent>
        <form onSubmit={handleSubmit} className="flex flex-col sm:flex-row gap-4">
          <div className="flex-1 space-y-2">
            <Label htmlFor="name">Nome do Processo</Label>
            <Input
              id="name"
              placeholder="exemplo.exe"
              value={name}
              onChange={(e) => setName(e.target.value)}
              className="font-mono"
            />
          </div>
          
          <div className="space-y-2 sm:w-40">
            <Label htmlFor="list">Lista</Label>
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
          
          <div className="flex items-end">
            <Button type="submit">
              <Plus className="h-4 w-4 mr-2" />
              Adicionar
            </Button>
          </div>
        </form>
      </CardContent>
    </Card>
  );
}
