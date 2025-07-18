import { useContext } from 'react';

import { AppContext } from '@/context/AppContextWrapper';

function useAppState() {
  const state = useContext(AppContext);

  return state;
}

export default useAppState;
