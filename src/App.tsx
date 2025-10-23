import { Button } from '@radix-ui/themes';
import { useState } from 'react';

function App() {
  const [count, setCount] = useState(0);

  return (
    <>
      <Button>Let's go</Button>
    </>
  );
}

export default App;
