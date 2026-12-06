import React, { useEffect } from 'react';
import Home from './Home';
import getCurrentUser from './features/getCurrentUser.js';
import { useDispatch } from 'react-redux';
import { setUserData } from './redux/userSlice.js';


const App = () => {
  const dispatch = useDispatch();

  useEffect(() => {
    const fetchUser = async () => {
      try {
       const data =  await getCurrentUser();

       dispatch(setUserData(data));

  // console.log("Current user data:", data);
      } catch (error) {
        console.error('Failed to fetch current user:', error);
      }
    };

    fetchUser();
  }, []);

  return (
    <div>
      <Home />
    </div>
  );
};

export default App;