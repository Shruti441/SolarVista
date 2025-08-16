import { Button } from '@/components/ui/button';
import { Smartphone } from 'lucide-react';

export function MobileButton() {
  const handleMobileAccess = () => {
    window.open('/mobile', '_blank');
  };

  return (
    <Button 
      onClick={handleMobileAccess}
      variant="outline"
      className="flex items-center space-x-2"
    >
      <Smartphone className="w-4 h-4" />
      <span>Field Tech App</span>
    </Button>
  );
}