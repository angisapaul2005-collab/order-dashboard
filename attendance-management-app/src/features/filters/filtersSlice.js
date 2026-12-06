import { createSlice } from '@reduxjs/toolkit';
import { localISODate } from '../../data/date';
import { seedSubjects } from '../../data/seed';
const today = localISODate();
let persisted = {}; try { persisted = typeof localStorage==='undefined'?{}:JSON.parse(localStorage.getItem('attendly:v1') || '{}').filters || {}; } catch {}
const defaults = { view:'attendance', date:today, department:'Computer Science', semester:'VI', section:'A', subjectId:'sub-algorithms', search:'', threshold:45, report:{studentId:'all',subjectId:'all',semester:'all',startDate:today.slice(0,7)+'-01',endDate:today,period:'daily'} };
const initialState = { ...defaults, ...persisted, report:{...defaults.report,...persisted.report} };
if(initialState.department==='All departments')initialState.department='Computer Science';
if(initialState.semester==='All semesters')initialState.semester='VI';
if(initialState.section==='All sections')initialState.section='A';
const initialSubjects=seedSubjects.filter(subject=>subject.department===initialState.department&&subject.semester===initialState.semester);
if(!initialSubjects.some(subject=>subject.id===initialState.subjectId))initialState.subjectId=initialSubjects[0]?.id||'';
const slice = createSlice({name:'filters',initialState,reducers:{
  filterChanged:(s,a)=>{
    const {key,value}=a.payload;
    s[key]=value;
    if(key==='department'||key==='semester'){
      const compatible=seedSubjects.filter(subject=>subject.department===s.department&&subject.semester===s.semester);
      if(s.department!=='All departments'&&s.semester!=='All semesters'&&!compatible.some(subject=>subject.id===s.subjectId))s.subjectId=compatible[0]?.id||'';
    }
  },
  reportFilterChanged:(s,a)=>{s.report[a.payload.key]=a.payload.value;},
  viewChanged:(s,a)=>{
    s.view=a.payload;
    if(a.payload==='attendance'){
      if(s.department==='All departments')s.department='Computer Science';
      if(s.semester==='All semesters')s.semester='VI';
      if(s.section==='All sections')s.section='A';
      const compatible=seedSubjects.filter(subject=>subject.department===s.department&&subject.semester===s.semester);
      if(!compatible.some(subject=>subject.id===s.subjectId))s.subjectId=compatible[0]?.id||'';
    }
  },
}});
export const {filterChanged,reportFilterChanged,viewChanged}=slice.actions;
export default slice.reducer;
