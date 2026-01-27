import { Header } from '@/components/Header';
import { ApplicationList } from '@/components/ApplicationList';
import { AddApplicationForm } from '@/components/AddApplicationForm';
import { ApiInfo } from '@/components/ApiInfo';
import { useApplicationList } from '@/hooks/useApplicationList';

const Index = () => {
  const { blacklist, addApplication, removeApplication } = useApplicationList();

  return (
    <div className="min-h-screen bg-background">
      <Header />
      
      <main className="container py-8 space-y-8">
        <AddApplicationForm onAdd={addApplication} />
        
        <ApplicationList
          applications={blacklist}
          onRemove={removeApplication}
        />
        
        <ApiInfo />
      </main>
    </div>
  );
};

export default Index;
