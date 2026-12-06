const names = [
  ['Aarav Sharma','Computer Science','VI','A','aarav.sharma@campus.edu'],['Diya Patel','Computer Science','VI','A','diya.patel@campus.edu'],['Ishaan Nair','Computer Science','VI','A','ishaan.nair@campus.edu'],['Meera Iyer','Computer Science','VI','A','meera.iyer@campus.edu'],['Rohan Das','Computer Science','VI','A','rohan.das@campus.edu'],['Ananya Rao','Information Technology','IV','B','ananya.rao@campus.edu'],['Kabir Mehta','Information Technology','IV','B','kabir.mehta@campus.edu'],['Sana Khan','Information Technology','IV','B','sana.khan@campus.edu'],['Vivaan Gupta','Electronics','II','A','vivaan.gupta@campus.edu'],['Tara Menon','Electronics','II','A','tara.menon@campus.edu'],['Arjun Reddy','Computer Science','VI','B','arjun.reddy@campus.edu'],['Nisha Thomas','Information Technology','IV','A','nisha.thomas@campus.edu'],['Dev Shah','Electronics','II','B','dev.shah@campus.edu'],['Pia Fernandes','Computer Science','VI','B','pia.fernandes@campus.edu']
];
export const seedStudents = names.map(([name, department, semester, section, email], i) => ({ id: `STU-${String(1001+i)}`, name, department, semester, section, email }));
export const seedSubjects = [
  {id:'sub-algorithms', name:'Design & Analysis of Algorithms', department:'Computer Science', semester:'VI'},
  {id:'sub-dbms', name:'Database Management Systems', department:'Computer Science', semester:'VI'},
  {id:'sub-networks', name:'Computer Networks', department:'Computer Science', semester:'VI'},
  {id:'sub-web', name:'Web Technologies', department:'Information Technology', semester:'IV'},
  {id:'sub-os', name:'Operating Systems', department:'Information Technology', semester:'IV'},
  {id:'sub-circuits', name:'Digital Circuits', department:'Electronics', semester:'II'},
];
import { localISODate } from './date';
export const isoDay = localISODate;
const today = isoDay(new Date());
export const seedAttendance = seedStudents.filter(s=>s.semester==='VI'&&s.section==='A').map((student,i)=>({
  id:`${today}|sub-algorithms|${student.id}`, studentId:student.id, subjectId:'sub-algorithms', date:today,
  status:['P','P','A','P','PL'][i], late:i===1
}));
