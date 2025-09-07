import { useState } from "react";
import { Button } from "@/components/ui/button";
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";
import { GraduationCap, Users, Brain, Trophy, BookOpen, Target } from "lucide-react";
import { StudentLogin } from "./StudentLogin";
import { TeacherLogin } from "./TeacherLogin";
import { StudentDashboard } from "./StudentDashboard";
import { TeacherDashboard } from "./TeacherDashboard";

const Index = () => {
  const [currentView, setCurrentView] = useState<'home' | 'student-login' | 'teacher-login' | 'student-dashboard' | 'teacher-dashboard'>('home');
  const [currentUser, setCurrentUser] = useState<any>(null);

  const handleLogin = (userData: any) => {
    setCurrentUser(userData);
    if (userData.type === 'student') {
      setCurrentView('student-dashboard');
    } else if (userData.type === 'teacher') {
      setCurrentView('teacher-dashboard');
    }
  };

  const handleLogout = () => {
    setCurrentUser(null);
    setCurrentView('home');
  };

  const handleNavigate = (path: string) => {
    if (path === '/') {
      setCurrentView('home');
    } else if (path === '/login-student') {
      setCurrentView('student-login');
    } else if (path === '/login-teacher') {
      setCurrentView('teacher-login');
    } else if (path === '/student-dashboard') {
      setCurrentView('student-dashboard');
    } else if (path === '/teacher-dashboard') {
      setCurrentView('teacher-dashboard');
    }
  };

  if (currentView === 'student-login') {
    return <StudentLogin onLogin={handleLogin} onNavigate={handleNavigate} />;
  }

  if (currentView === 'teacher-login') {
    return <TeacherLogin onLogin={handleLogin} onNavigate={handleNavigate} />;
  }

  if (currentView === 'student-dashboard') {
    return <StudentDashboard studentData={currentUser} onNavigate={handleNavigate} onLogout={handleLogout} />;
  }

  if (currentView === 'teacher-dashboard') {
    return <TeacherDashboard teacherData={currentUser} onNavigate={handleNavigate} onLogout={handleLogout} />;
  }

  return (
    <div className="min-h-screen bg-gradient-to-br from-background via-muted/10 to-background">
      {/* Hero Section */}
      <div className="container mx-auto px-4 py-16">
        <div className="text-center mb-16">
          <div className="gradient-hero p-4 rounded-full w-20 h-20 mx-auto mb-6 flex items-center justify-center animate-float">
            <GraduationCap className="h-10 w-10 text-white" />
          </div>
          <h1 className="text-5xl font-bold mb-6 bg-gradient-to-r from-primary via-secondary to-accent bg-clip-text text-transparent">
            EduPlatform
          </h1>
          <p className="text-xl text-muted-foreground max-w-2xl mx-auto mb-8">
            Transform learning with AI-powered education, interactive games, and personalized progress tracking
          </p>
          <div className="flex flex-col sm:flex-row gap-4 justify-center">
            <Button variant="hero" size="lg" onClick={() => setCurrentView('student-login')}>
              <Users className="h-5 w-5 mr-2" />
              Student Portal
            </Button>
            <Button variant="secondary" size="lg" onClick={() => setCurrentView('teacher-login')}>
              <BookOpen className="h-5 w-5 mr-2" />
              Teacher Portal
            </Button>
          </div>
        </div>

        {/* Features Grid */}
        <div className="grid grid-cols-1 md:grid-cols-3 gap-8 max-w-6xl mx-auto">
          <Card className="gradient-card border hover:shadow-educational transition-smooth">
            <CardHeader className="text-center">
              <div className="gradient-accent p-3 rounded-full w-12 h-12 mx-auto mb-4">
                <Brain className="h-6 w-6 text-white" />
              </div>
              <CardTitle>Socratic AI Tutor</CardTitle>
              <CardDescription>
                Learn through guided questioning with our intelligent AI that helps you discover answers
              </CardDescription>
            </CardHeader>
          </Card>

          <Card className="gradient-card border hover:shadow-educational transition-smooth">
            <CardHeader className="text-center">
              <div className="gradient-primary p-3 rounded-full w-12 h-12 mx-auto mb-4">
                <Trophy className="h-6 w-6 text-white" />
              </div>
              <CardTitle>Interactive Games</CardTitle>
              <CardDescription>
                Master subjects through engaging educational games designed for different learning styles
              </CardDescription>
            </CardHeader>
          </Card>

          <Card className="gradient-card border hover:shadow-educational transition-smooth">
            <CardHeader className="text-center">
              <div className="gradient-secondary p-3 rounded-full w-12 h-12 mx-auto mb-4">
                <Target className="h-6 w-6 text-white" />
              </div>
              <CardTitle>Progress Tracking</CardTitle>
              <CardDescription>
                Monitor learning progress with detailed analytics for students and comprehensive insights for teachers
              </CardDescription>
            </CardHeader>
          </Card>
        </div>
      </div>
    </div>
  );
};

export default Index;
