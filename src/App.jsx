
import { Route } from 'react-router-dom';
import { Routes } from 'react-router-dom';

import Nav from './component/Nav.jsx';
import Mainroutes from './Mainroutes.jsx';
const App = () => {
  return (
    <div className="text-white bg-gray-800  w-screen h-screen p-2">
      <Nav />
      <Mainroutes />

    </div>
  );
};

export default App;