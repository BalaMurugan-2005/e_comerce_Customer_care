import React from 'react';
import { BrowserRouter as Router } from 'react-router-dom';
import SupportRoutes from './routes';

function App() {
  return (
    <Router>
      <SupportRoutes />
    </Router>
  );
}

export default App;