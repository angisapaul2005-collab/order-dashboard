import { configureStore } from '@reduxjs/toolkit';
import students from '../features/students/studentsSlice';
import attendance from '../features/attendance/attendanceSlice';
import filters from '../features/filters/filtersSlice';
import subjects from '../features/subjects/subjectsSlice';
export const actionLogger=()=>next=>action=>{if(import.meta.env?.DEV) console.info(`[redux] ${action.type}`,action.payload??'');return next(action);};
export const persistenceMiddleware=store=>next=>action=>{const result=next(action);if(typeof localStorage!=='undefined'&&action.type!=='@@redux/INIT'){const s=store.getState();try{localStorage.setItem('attendly:v1',JSON.stringify({students:s.students.ids.map(id=>s.students.entities[id]),attendance:s.attendance.records,filters:s.filters}));}catch(error){console.warn('Could not persist attendance data',error);}}return result;};
export const store=configureStore({reducer:{students,attendance,filters,subjects},middleware:getDefault=>getDefault().concat(actionLogger,persistenceMiddleware)});
