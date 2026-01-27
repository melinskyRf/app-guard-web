import { Header } from '@/components/Header';
import { ApplicationList } from '@/components/ApplicationList';
import { AddApplicationForm } from '@/components/AddApplicationForm';
import { ApiInfo } from '@/components/ApiInfo';
import { useApplicationList } from '@/hooks/useApplicationList';

const Index = () => {
  const { whitelist, blacklist, addApplication, removeApplication, moveApplication } = useApplicationList();

  return (
    <div className="min-h-screen bg-background">
      <Header />
      
      <main className="container py-8 space-y-8">
        <AddApplicationForm onAdd={addApplication} />
        
        <div className="grid gap-6 lg:grid-cols-2">
          <ApplicationList
            applications={whitelist}
            listType="whitelist"
            onRemove={removeApplication}
            onMove={moveApplication}
          />
          <ApplicationList
            applications={blacklist}
            listType="blacklist"
            onRemove={removeApplication}
            onMove={moveApplication}
          />
        </div>
        
        <ApiInfo />
      </main>
    </div>
  );
};

export default Index;
