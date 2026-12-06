import { createSlice } from '@reduxjs/toolkit';
import { seedSubjects } from '../../data/seed';
const subjectsSlice = createSlice({name:'subjects', initialState:seedSubjects, reducers:{subjectAdded:(state,action)=>{state.push(action.payload);}}});
export const {subjectAdded} = subjectsSlice.actions;
export default subjectsSlice.reducer;
