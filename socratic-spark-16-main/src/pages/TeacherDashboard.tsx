import { useState } from "react";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Badge } from "@/components/ui/badge";
import { Navbar } from "@/components/Navbar";
import { ProgressChart } from "@/components/ProgressChart";
import { Users, BookOpen, TrendingUp, AlertTriangle, School, Trophy } from "lucide-react";

interface TeacherDashboardProps {
  teacherData?: any;
  onNavigate?: (path: string) => void;
  onLogout?: () => void;
}

export const TeacherDashboard = ({ teacherData, onNavigate, onLogout }: TeacherDashboardProps) => {
  const [selectedStudent, setSelectedStudent] = useState<string | null>(null);

  const mockStudents = [
    { id: '1', name: 'Alice Johnson', grade: '10', overallScore: 85, weeklyImprovement: 12 },
    { id: '2', name: 'Bob Smith', grade: '10', overallScore: 78, weeklyImprovement: 8 },
    { id: '3', name: 'Carol Davis', grade: '10', overallScore: 92, weeklyImprovement: 5 },
    { id: '4', name: 'David Wilson', grade: '10', overallScore: 75, weeklyImprovement: -2 },
  ];

  const mockProgressData = [
    { subject: 'Mathematics', score: 85, improvement: 12, timeSpent: 24, gamesCompleted: 8 },
    { subject: 'Science', score: 78, improvement: 8, timeSpent: 18, gamesCompleted: 6 },
    { subject: 'English', score: 92, improvement: 5, timeSpent: 15, gamesCompleted: 5 },
    { subject: 'History', score: 75, improvement: -2, timeSpent: 12, gamesCompleted: 4 },
  ];

  const mockTimeSeriesData = [
    { date: '2024-01-01', score: 70, engagement: 60 },
    { date: '2024-01-08', score: 75, engagement: 65 },
    { date: '2024-01-15', score: 78, engagement: 70 },
    { date: '2024-01-22', score: 82, engagement: 75 },
    { date: '2024-01-29', score: 85, engagement: 80 },
  ];

  const mockOverallStats = {
    totalScore: 82,
    totalTimeSpent: 69,
    gamesCompleted: 23,
    weeklyImprovement: 8
  };

  return (
    <div className="min-h-screen bg-background">
      <Navbar
        userType="teacher"
        userName={teacherData?.name}
        onNavigate={onNavigate}
        onLogout={onLogout}
      />
      
      <div className="container mx-auto px-4 py-8">
        <div className="space-y-8">
          {/* Welcome Section */}
          <div className="gradient-card rounded-lg p-6 border">
            <h2 className="text-2xl font-bold mb-2">
              Welcome, {teacherData?.name || 'Teacher'}! 👩‍🏫
            </h2>
            <p className="text-muted-foreground">
              Monitor your students' progress and guide their learning journey
            </p>
          </div>

          {/* Class Overview */}
          <div className="grid grid-cols-1 md:grid-cols-4 gap-6">
            <Card>
              <CardContent className="flex items-center p-4">
                <div className="gradient-secondary p-3 rounded-lg mr-3">
                  <Users className="h-5 w-5 text-white" />
                </div>
                <div>
                  <p className="text-sm text-muted-foreground">Total Students</p>
                  <p className="text-2xl font-bold">{mockStudents.length}</p>
                </div>
              </CardContent>
            </Card>

            <Card>
              <CardContent className="flex items-center p-4">
                <div className="gradient-primary p-3 rounded-lg mr-3">
                  <BookOpen className="h-5 w-5 text-white" />
                </div>
                <div>
                  <p className="text-sm text-muted-foreground">Avg. Score</p>
                  <p className="text-2xl font-bold">82%</p>
                </div>
              </CardContent>
            </Card>

            <Card>
              <CardContent className="flex items-center p-4">
                <div className="gradient-accent p-3 rounded-lg mr-3">
                  <TrendingUp className="h-5 w-5 text-white" />
                </div>
                <div>
                  <p className="text-sm text-muted-foreground">Improvement</p>
                  <p className="text-2xl font-bold text-success">+8%</p>
                </div>
              </CardContent>
            </Card>

            <Card>
              <CardContent className="flex items-center p-4">
                <div className="gradient-primary p-3 rounded-lg mr-3">
                  <AlertTriangle className="h-5 w-5 text-white" />
                </div>
                <div>
                  <p className="text-sm text-muted-foreground">Need Help</p>
                  <p className="text-2xl font-bold">1</p>
                </div>
              </CardContent>
            </Card>
          </div>

          {/* Student List */}
          <Card>
            <CardHeader>
              <CardTitle>Student Progress Overview</CardTitle>
            </CardHeader>
            <CardContent>
              <div className="space-y-4">
                {mockStudents.map((student) => (
                  <div 
                    key={student.id}
                    className="flex items-center justify-between p-4 border rounded-lg hover:shadow-educational transition-smooth cursor-pointer"
                    onClick={() => setSelectedStudent(student.id)}
                  >
                    <div className="flex items-center space-x-4">
                      <div className="gradient-primary p-2 rounded-full">
                        <Users className="h-4 w-4 text-white" />
                      </div>
                      <div>
                        <p className="font-medium">{student.name}</p>
                        <p className="text-sm text-muted-foreground">Grade {student.grade}</p>
                      </div>
                    </div>
                    <div className="flex items-center space-x-4">
                      <div className="text-right">
                        <p className="font-medium">{student.overallScore}%</p>
                        <p className={`text-xs ${student.weeklyImprovement >= 0 ? 'text-success' : 'text-destructive'}`}>
                          {student.weeklyImprovement >= 0 ? '+' : ''}{student.weeklyImprovement}% this week
                        </p>
                      </div>
                      <Button size="sm" onClick={() => setSelectedStudent(student.id)}>
                        View Details
                      </Button>
                    </div>
                  </div>
                ))}
              </div>
            </CardContent>
          </Card>

          {/* Detailed Progress */}
          {selectedStudent && (
            <div className="space-y-6">
              <div className="flex items-center justify-between">
                <h3 className="text-xl font-bold">
                  Detailed Progress - {mockStudents.find(s => s.id === selectedStudent)?.name}
                </h3>
                <Button variant="outline" onClick={() => setSelectedStudent(null)}>
                  Close Details
                </Button>
              </div>
              <ProgressChart
                studentName={mockStudents.find(s => s.id === selectedStudent)?.name}
                progressData={mockProgressData}
                timeSeriesData={mockTimeSeriesData}
                overallStats={mockOverallStats}
              />
            </div>
          )}
        </div>
      </div>
    </div>
  );
};