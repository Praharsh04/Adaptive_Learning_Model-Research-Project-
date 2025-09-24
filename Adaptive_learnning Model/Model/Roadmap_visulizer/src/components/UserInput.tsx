
import { useState } from 'react';
import { useUser } from '@/contexts/UserProvider';
import { Button } from '@/components/ui/button';
import { Input } from '@/components/ui/input';
import { Dialog, DialogContent, DialogHeader, DialogTitle, DialogDescription } from '@/components/ui/dialog';

const UserInput = () => {
  const [inputValue, setInputValue] = useState('');
  const { setUserId } = useUser();

  const handleSubmit = () => {
    if (inputValue.trim()) {
      setUserId(inputValue.trim());
    }
  };

  return (
    <Dialog open={true}>
      <DialogContent>
        <DialogHeader>
          <DialogTitle>Enter Your User ID</DialogTitle>
          <DialogDescription>
            Please enter your user ID to load your personalized roadmap.
          </DialogDescription>
        </DialogHeader>
        <div className="flex gap-2">
          <Input
            type="text"
            placeholder="User ID"
            value={inputValue}
            onChange={(e) => setInputValue(e.target.value)}
          />
          <Button onClick={handleSubmit}>Load</Button>
        </div>
      </DialogContent>
    </Dialog>
  );
};

export default UserInput;
