import { useState } from 'react'
import './App.css'

function App(){
  // General
  const [name, setName] = useState('John Doe.');
  const [email, setEmail] = useState('john.doe@example.com');
  const [phoneNumber, setPhoneNumber] = useState('(987) 555-1234');

  // Education
  const [schoolName, setSchoolName] = useState('Harvard University');
  const [major, setMajor] = useState('B.S. Computer Science');
  const [studyStart, setStudyStart] = useState('2023-09');
  const [studyEnd, setStudyEnd] = useState('2027-05');

  const newJob = () => ({
    companyName: 'NVIDIA',
    positionTitle: 'Software Engineering Intern',
    jobResponsibilities:
`Optimized data pipeline; reduced runtime by 35%.
Built internal dashboard (React) used by 20+ engineers.
Wrote tests; increased coverage to 85%.`,
    workStart: '2025-06',
    workEnd: '2025-08'
  });

  const [jobs, setJobs] = useState([ newJob() ]);

  // Helpers
  const monthName = (ym) => {
    if(!ym) return '';
    const [y,m] = ym.split('-').map(Number);
    return new Date(y, m-1, 1).toLocaleString(undefined, { month:'short', year:'numeric' });
  };
  const range = (start, end) => {
    if(!start && !end) return '';
    if(start && !end) return `${monthName(start)} – Present`;
    if(!start && end) return `– ${monthName(end)}`;
    return `${monthName(start)} – ${monthName(end)}`;
  };

  const updateJob = (idx, field, value) => {
    setJobs(prev => prev.map((j,i) => i===idx ? { ...j, [field]: value } : j));
  };
  const addJob = () => setJobs(prev => [...prev, newJob()]);
  const removeJob = (idx) => setJobs(prev => prev.filter((_,i)=> i!==idx));

  const bulletsFrom = (text) =>
    text.split(/\r?\n/).map(s=>s.trim()).filter(Boolean);

  return (
    <div className="application">
      <div className="cv-inputs">
        <h2>General</h2>
        <label>Name<input value={name} onChange={e=>setName(e.target.value)} /></label>
        <label>Email<input type="email" value={email} onChange={e=>setEmail(e.target.value)} /></label>
        <label>Phone<input type="tel" value={phoneNumber} onChange={e=>setPhoneNumber(e.target.value)} /></label>

        <h2>Education</h2>
        <label>School<input value={schoolName} onChange={e=>setSchoolName(e.target.value)} /></label>
        <label>Major<input value={major} onChange={e=>setMajor(e.target.value)} /></label>
        <label>Start (month)<input type="month" value={studyStart} onChange={e=>setStudyStart(e.target.value)} /></label>
        <label>End (month)<input type="month" value={studyEnd} onChange={e=>setStudyEnd(e.target.value)} /></label>

        <h2>Experience</h2>
        {jobs.map((job, idx) => (
          <div key={idx} style={{borderTop:'1px solid #2a2f3a', paddingTop:12, marginTop:8}}>
            <label>Company
              <input value={job.companyName} onChange={e=>updateJob(idx,'companyName',e.target.value)} />
            </label>
            <label>Title
              <input value={job.positionTitle} onChange={e=>updateJob(idx,'positionTitle',e.target.value)} />
            </label>
            <label>Responsibilities
              <textarea
                value={job.jobResponsibilities}
                onChange={e=>updateJob(idx,'jobResponsibilities',e.target.value)}
                placeholder="One bullet per line"
              />
            </label>
            <label>Start (month)
              <input type="month" value={job.workStart} onChange={e=>updateJob(idx,'workStart',e.target.value)} />
            </label>
            <label>End (month)
              <input type="month" value={job.workEnd} onChange={e=>updateJob(idx,'workEnd',e.target.value)} />
            </label>
            <div style={{display:'flex', gap:8, marginTop:8}}>
              <button className="remove-row" onClick={()=>removeJob(idx)}>Remove job</button>
            </div>
          </div>
        ))}
        <button className="add-row" onClick={addJob}>+ Add another job</button>
      </div>

      <div className="cv">
        <header className="cv-top">
          <h1>{name}</h1>
          <div className="sub">{email} · {phoneNumber}</div>
        </header>

        <section>
          <div className="section-title">Education</div>
          <h2>
            {schoolName} <span className="cv-muted">({range(studyStart, studyEnd)})</span>
          </h2>
          <h3>{major}</h3>
        </section>

        <section>
          <div className="section-title">Experience</div>
          {jobs.map((job, idx)=>(
            <div key={idx} style={{marginBottom:12}}>
              <h2>
                {job.positionTitle} @ {job.companyName}
                <span className="cv-muted"> ({range(job.workStart, job.workEnd)})</span>
              </h2>
              <div className="cv-bullets">
                <ul>
                  {bulletsFrom(job.jobResponsibilities).map((b,i)=><li key={i}>{b}</li>)}
                </ul>
              </div>
            </div>
          ))}
        </section>
      </div>
    </div>
  );
}

export default App;
