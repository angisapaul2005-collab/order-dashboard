import { createAsyncThunk, createSlice } from '@reduxjs/toolkit';
import { seedAttendance } from '../../data/seed';
let persisted=[]; try { persisted=typeof localStorage==='undefined'?[]:JSON.parse(localStorage.getItem('attendly:v1') || '{}').attendance || []; } catch {}
export const fetchAttendance=createAsyncThunk('attendance/fetch',async()=>{await new Promise(r=>setTimeout(r,160));return persisted.length?persisted:seedAttendance;});
export const saveAttendance=createAsyncThunk('attendance/save',async(records)=>{
  await new Promise(r=>setTimeout(r,250));
  if(!Array.isArray(records)) throw new Error('Attendance records are invalid');
  return records;
});
const slice=createSlice({name:'attendance',initialState:{records:[],draft:{},status:'idle',saveStatus:'idle',error:null,savedAt:null},reducers:{
  markDraft:(s,a)=>{const {studentId,subjectId,date,status,late}=a.payload;const id=`${date}|${subjectId}|${studentId}`;s.draft[id]={status,late:Boolean(late)};},
  clearDraft:s=>{s.draft={};},
  attendanceUpserted:(s,a)=>{for(const record of a.payload){const id=`${record.date}|${record.subjectId}|${record.studentId}`;const next={...record,id};const i=s.records.findIndex(r=>r.id===id);i<0?s.records.push(next):s.records[i]=next;}}
},extraReducers:b=>b.addCase(fetchAttendance.pending,s=>{s.status='loading';s.error=null;})
  .addCase(fetchAttendance.fulfilled,(s,a)=>{s.status='succeeded';s.records=a.payload;})
  .addCase(fetchAttendance.rejected,(s,a)=>{s.status='failed';s.error=a.error.message||'Could not load attendance';})
  .addCase(saveAttendance.pending,s=>{s.saveStatus='saving';s.error=null;})
  .addCase(saveAttendance.fulfilled,(s,a)=>{for(const record of a.payload){const id=`${record.date}|${record.subjectId}|${record.studentId}`;const next={...record,id};const i=s.records.findIndex(r=>r.id===id);i<0?s.records.push(next):s.records[i]=next;}s.draft={};s.saveStatus='saved';s.savedAt=new Date().toISOString();})
  .addCase(saveAttendance.rejected,(s,a)=>{s.saveStatus='failed';s.error=a.error.message||'Could not save attendance';})
});
export const {markDraft,clearDraft,attendanceUpserted}=slice.actions;
export default slice.reducer;
