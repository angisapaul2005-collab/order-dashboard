import { createAsyncThunk, createEntityAdapter, createSlice } from '@reduxjs/toolkit';
import { seedStudents } from '../../data/seed';

const persisted = (() => { try { return typeof localStorage==='undefined' ? null : JSON.parse(localStorage.getItem('attendly:v1') || '{}').students; } catch { return null; } })();
export const studentsAdapter = createEntityAdapter({ selectId: student => student.id, sortComparer: (a,b) => a.name.localeCompare(b.name) });
const initialState = studentsAdapter.getInitialState({status:'idle', error:null});
export const fetchStudents = createAsyncThunk('students/fetch', async () => {
  await new Promise(resolve => setTimeout(resolve, 180));
  return Array.isArray(persisted) ? persisted : seedStudents;
});
const studentsSlice = createSlice({ name:'students', initialState, reducers:{
  studentAdded: studentsAdapter.addOne,
  studentUpdated: studentsAdapter.updateOne,
  studentDeleted: studentsAdapter.removeOne,
}, extraReducers: builder => builder.addCase(fetchStudents.pending,(s)=>{s.status='loading';s.error=null;})
  .addCase(fetchStudents.fulfilled,(s,a)=>{s.status='succeeded';studentsAdapter.setAll(s,a.payload);})
  .addCase(fetchStudents.rejected,(s,a)=>{s.status='failed';s.error=a.error.message || 'Could not load students';})
});
export const { studentAdded, studentUpdated, studentDeleted } = studentsSlice.actions;
export const studentSelectors = studentsAdapter.getSelectors(state => state.students);
export default studentsSlice.reducer;
