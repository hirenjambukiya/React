import { configureStore } from '@reduxjs/toolkit';
import counterSlice from './features/counterSlice';
import  searchreducer  from './features/searchSlice';
import collectionsreducer from './features/collectionSlice';

export const store = configureStore(
    {
        reducer: {
            counter: counterSlice,
            search:searchreducer,
            collections:collectionsreducer
        },
        
            
        
    }
);
export default store;
