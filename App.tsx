import React, { useState, useEffect, useMemo } from 'react';
import { Student, SUBJECTS, BRANCHES, LEVELS } from './types';
import Sidebar from './components/Sidebar';
import Header from './components/Header';
import DashboardCard from './components/DashboardCard';
import { 
  ClassAverageChart, 
  SubjectTrendChart, 
  GradeDistributionChart
} from './components/PerformanceCharts';
import { TopStudents, ScoreHeatmap, AtRiskStudents } from './components/StudentWidgets';
import { generateMockData } from './services/mockDataService';

const App: React.FC = () => {
  const [students, setStudents] = useState<Student[]>(() => generateMockData(150));
  const [filteredStudents, setFilteredStudents] = useState<Student[]>([]);
  
  const [selectedSubject, setSelectedSubject] = useState<string>('All');
  const [selectedBranch, setSelectedBranch] = useState<string>(BRANCHES[0]);
  const [selectedLevel, setSelectedLevel] = useState<string>('All');
  const [selectedTestName, setSelectedTestName] = useState<string>('All');

  const availableTestNames = useMemo(() => Array.from(new Set(students.map(s => s.testName))).sort(), [students]);
  
  const handleDataUpload = (uploadedData: Student[]) => {
    setStudents(uploadedData);
    setSelectedTestName('All');
  };

  useEffect(() => {
    let tempStudents = students;
    
    if (selectedTestName !== 'All') {
      tempStudents = tempStudents.filter(s => s.testName === selectedTestName);
    }

    // Note: Branch and Level filters are for UI demonstration as mock data is simple.
    // The class filter has been removed and data defaults to Class 10.
    setFilteredStudents(tempStudents);
  }, [students, selectedTestName, selectedBranch, selectedLevel]);

  return (
    <div className="flex h-screen bg-slate-100 font-sans">
      <Sidebar />
      <div className="flex-1 flex flex-col overflow-y-auto">
        <Header 
          filters={{ selectedSubject, selectedBranch, selectedLevel, selectedTestName }}
          setFilters={{ setSelectedSubject, setSelectedBranch, setSelectedLevel, setSelectedTestName }}
          onDataUpload={handleDataUpload}
          availableTestNames={availableTestNames}
        />
        <main className="p-4 sm:p-6 lg:p-8 grid grid-cols-12 gap-6">
          <DashboardCard title="Class-wise Average Marks" className="col-span-12 lg:col-span-8">
            <ClassAverageChart students={students} />
          </DashboardCard>
          <DashboardCard title="Top 5 Students" className="col-span-12 md:col-span-6 lg:col-span-4">
            <TopStudents students={filteredStudents} />
          </DashboardCard>
          
          <DashboardCard title="Subject Performance Trend" className="col-span-12 md:col-span-6 lg:col-span-5">
             <SubjectTrendChart students={filteredStudents} />
          </DashboardCard>
          <DashboardCard title="Grade Distribution" className="col-span-12 md:col-span-6 lg:col-span-3">
            <GradeDistributionChart students={filteredStudents} />
          </DashboardCard>
          <DashboardCard title="At-Risk Students" className="col-span-12 md:col-span-6 lg:col-span-4">
             <AtRiskStudents students={filteredStudents} />
          </DashboardCard>

          <DashboardCard title="Student vs. Subject Score Heatmap" className="col-span-12">
            <ScoreHeatmap students={filteredStudents.slice(0, 10)} />
          </DashboardCard>
        </main>
      </div>
    </div>
  );
};

export default App;
