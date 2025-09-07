import { useState } from "react";
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Badge } from "@/components/ui/badge";
import { Progress } from "@/components/ui/progress";
import { Navbar } from "@/components/Navbar";
import { GameCard } from "@/components/GameCard";
import { ProgressChart } from "@/components/ProgressChart";
import { SocraticBot } from "@/components/SocraticBot";
import { 
  Trophy, 
  Brain, 
  BookOpen, 
  Target, 
  Clock, 
  TrendingUp, 
  PlayCircle, 
  MessageCircle,
  Star,
  Award,
  Flame
} from "lucide-react";

interface StudentDashboardProps {
  studentData?: {
    id: string;
    name: string;
    email: string;
    grade: string;
  };
  onNavigate?: (path: string) => void;
  onLogout?: () => void;
}

export const StudentDashboard = ({ studentData, onNavigate, onLogout }: StudentDashboardProps) => {
  const [activeView, setActiveView] = useState<'dashboard' | 'games' | 'bot' | 'progress'>('dashboard');

  // Mock data - replace with real data from your backend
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

  const mockGames = [
    {
      id: '1',
      title: 'Algebra Adventure',
      description: 'Master algebraic equations through interactive puzzles and challenges',
      category: 'Mathematics',
      difficulty: 'Medium' as const,
      duration: 15,
      playerCount: 'Single Player',
      rating: 4.8,
      progress: 65,
      isCompleted: false
    },
    {
      id: '2',
      title: 'Ecosystem Explorer',
      description: 'Discover the interconnected world of ecosystems and biodiversity',
      category: 'Science',
      difficulty: 'Easy' as const,
      duration: 20,
      playerCount: 'Single Player',
      rating: 4.6,
      progress: 100,
      isCompleted: true
    },
    {
      id: '3',
      title: 'Grammar Galaxy',
      description: 'Navigate through space while mastering grammar rules and language arts',
      category: 'English',
      difficulty: 'Easy' as const,
      duration: 12,
      playerCount: 'Single Player',
      rating: 4.7,
      progress: 30,
      isCompleted: false
    },
    {
      id: '4',
      title: 'Time Travel Chronicles',
      description: 'Journey through history and experience major historical events',
      category: 'History',
      difficulty: 'Hard' as const,
      duration: 25,
      playerCount: 'Multiplayer',
      rating: 4.9,
      progress: 0,
      isCompleted: false
    }
  ];

  const handleGamePlay = (gameId: string) => {
    console.log('Playing game:', gameId);
    // Implement game navigation logic
  };

  const renderDashboardContent = () => {
    switch (activeView) {
      case 'games':
        return (
          <div className="space-y-6">
            <div className="flex items-center justify-between">
              <h2 className="text-2xl font-bold">Learning Games</h2>
              <Badge variant="outline" className="text-sm">
                {mockGames.length} Available Games
              </Badge>
            </div>
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
              {mockGames.map((game) => (
                <GameCard
                  key={game.id}
                  {...game}
                  onPlay={handleGamePlay}
                />
              ))}
            </div>
          </div>
        );

      case 'bot':
        return (
          <div className="space-y-6">
            <div className="flex items-center justify-between">
              <h2 className="text-2xl font-bold">AI Tutor</h2>
              <Badge variant="outline" className="text-sm">
                Always Available
              </Badge>
            </div>
            <SocraticBot />
          </div>
        );

      case 'progress':
        return (
          <div className="space-y-6">
            <div className="flex items-center justify-between">
              <h2 className="text-2xl font-bold">My Progress</h2>
              <Badge variant="outline" className="text-sm">
                Updated Daily
              </Badge>
            </div>
            <ProgressChart
              studentName={studentData?.name}
              progressData={mockProgressData}
              timeSeriesData={mockTimeSeriesData}
              overallStats={mockOverallStats}
            />
          </div>
        );

      default:
        return (
          <div className="space-y-8">
            {/* Welcome Section */}
            <div className="gradient-card rounded-lg p-6 border">
              <div className="flex items-center justify-between">
                <div>
                  <h2 className="text-2xl font-bold mb-2">
                    Welcome back, {studentData?.name || 'Student'}! 🎓
                  </h2>
                  <p className="text-muted-foreground">
                    Ready to continue your learning journey? You're making great progress!
                  </p>
                </div>
                <div className="hidden md:block">
                  <div className="gradient-primary p-4 rounded-full animate-float">
                    <Trophy className="h-8 w-8 text-white" />
                  </div>
                </div>
              </div>
            </div>

            {/* Quick Stats */}
            <div className="grid grid-cols-1 md:grid-cols-4 gap-6">
              <Card className="gradient-card border">
                <CardContent className="flex items-center p-4">
                  <div className="gradient-primary p-3 rounded-lg mr-3">
                    <Target className="h-5 w-5 text-white" />
                  </div>
                  <div>
                    <p className="text-sm text-muted-foreground">Overall Score</p>
                    <p className="text-2xl font-bold">82%</p>
                  </div>
                </CardContent>
              </Card>

              <Card className="gradient-card border">
                <CardContent className="flex items-center p-4">
                  <div className="gradient-secondary p-3 rounded-lg mr-3">
                    <Flame className="h-5 w-5 text-white" />
                  </div>
                  <div>
                    <p className="text-sm text-muted-foreground">Streak</p>
                    <p className="text-2xl font-bold">7 days</p>
                  </div>
                </CardContent>
              </Card>

              <Card className="gradient-card border">
                <CardContent className="flex items-center p-4">
                  <div className="gradient-accent p-3 rounded-lg mr-3">
                    <Trophy className="h-5 w-5 text-white" />
                  </div>
                  <div>
                    <p className="text-sm text-muted-foreground">Games Won</p>
                    <p className="text-2xl font-bold">23</p>
                  </div>
                </CardContent>
              </Card>

              <Card className="gradient-card border">
                <CardContent className="flex items-center p-4">
                  <div className="gradient-primary p-3 rounded-lg mr-3">
                    <TrendingUp className="h-5 w-5 text-white" />
                  </div>
                  <div>
                    <p className="text-sm text-muted-foreground">This Week</p>
                    <p className="text-2xl font-bold text-success">+8%</p>
                  </div>
                </CardContent>
              </Card>
            </div>

            {/* Quick Actions */}
            <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
              <Card className="hover:shadow-educational transition-smooth cursor-pointer" onClick={() => setActiveView('games')}>
                <CardHeader className="flex flex-row items-center space-y-0 pb-2">
                  <div className="gradient-accent p-2 rounded-lg mr-3">
                    <PlayCircle className="h-5 w-5 text-white" />
                  </div>
                  <div>
                    <CardTitle className="text-lg">Play Games</CardTitle>
                    <CardDescription>
                      Continue your learning adventure
                    </CardDescription>
                  </div>
                </CardHeader>
                <CardContent>
                  <p className="text-sm text-muted-foreground mb-3">
                    4 games available • 2 in progress
                  </p>
                  <Button variant="game" className="w-full">
                    Start Playing
                  </Button>
                </CardContent>
              </Card>

              <Card className="hover:shadow-educational transition-smooth cursor-pointer" onClick={() => setActiveView('bot')}>
                <CardHeader className="flex flex-row items-center space-y-0 pb-2">
                  <div className="gradient-primary p-2 rounded-lg mr-3">
                    <Brain className="h-5 w-5 text-white" />
                  </div>
                  <div>
                    <CardTitle className="text-lg">AI Tutor</CardTitle>
                    <CardDescription>
                      Get personalized help & guidance
                    </CardDescription>
                  </div>
                </CardHeader>
                <CardContent>
                  <p className="text-sm text-muted-foreground mb-3">
                    Ask questions • Get guided learning
                  </p>
                  <Button className="w-full">
                    <MessageCircle className="h-4 w-4 mr-2" />
                    Start Chat
                  </Button>
                </CardContent>
              </Card>

              <Card className="hover:shadow-educational transition-smooth cursor-pointer" onClick={() => setActiveView('progress')}>
                <CardHeader className="flex flex-row items-center space-y-0 pb-2">
                  <div className="gradient-secondary p-2 rounded-lg mr-3">
                    <BookOpen className="h-5 w-5 text-white" />
                  </div>
                  <div>
                    <CardTitle className="text-lg">My Progress</CardTitle>
                    <CardDescription>
                      Track your learning journey
                    </CardDescription>
                  </div>
                </CardHeader>
                <CardContent>
                  <p className="text-sm text-muted-foreground mb-3">
                    View detailed analytics & insights
                  </p>
                  <Button variant="secondary" className="w-full">
                    View Progress
                  </Button>
                </CardContent>
              </Card>
            </div>

            {/* Recent Activity */}
            <Card>
              <CardHeader>
                <CardTitle className="flex items-center space-x-2">
                  <Clock className="h-5 w-5" />
                  <span>Recent Activity</span>
                </CardTitle>
              </CardHeader>
              <CardContent>
                <div className="space-y-4">
                  <div className="flex items-center justify-between py-2 border-b">
                    <div className="flex items-center space-x-3">
                      <div className="bg-success p-2 rounded-full">
                        <Trophy className="h-4 w-4 text-white" />
                      </div>
                      <div>
                        <p className="font-medium">Completed Ecosystem Explorer</p>
                        <p className="text-xs text-muted-foreground">Science • 2 hours ago</p>
                      </div>
                    </div>
                    <Badge variant="outline">+50 XP</Badge>
                  </div>
                  
                  <div className="flex items-center justify-between py-2 border-b">
                    <div className="flex items-center space-x-3">
                      <div className="bg-primary p-2 rounded-full">
                        <Brain className="h-4 w-4 text-white" />
                      </div>
                      <div>
                        <p className="font-medium">Asked AI Tutor about photosynthesis</p>
                        <p className="text-xs text-muted-foreground">Science • 1 day ago</p>
                      </div>
                    </div>
                    <Badge variant="outline">Discussion</Badge>
                  </div>
                  
                  <div className="flex items-center justify-between py-2">
                    <div className="flex items-center space-x-3">
                      <div className="bg-warning p-2 rounded-full">
                        <Star className="h-4 w-4 text-white" />
                      </div>
                      <div>
                        <p className="font-medium">Achieved 7-day learning streak</p>
                        <p className="text-xs text-muted-foreground">Overall • 2 days ago</p>
                      </div>
                    </div>
                    <Badge variant="outline">Achievement</Badge>
                  </div>
                </div>
              </CardContent>
            </Card>
          </div>
        );
    }
  };

  return (
    <div className="min-h-screen bg-background">
      <Navbar
        userType="student"
        userName={studentData?.name}
        onNavigate={onNavigate}
        onLogout={onLogout}
      />
      
      <div className="container mx-auto px-4 py-8">
        {/* Navigation Tabs */}
        <div className="flex items-center space-x-2 mb-8 overflow-x-auto">
          <Button
            variant={activeView === 'dashboard' ? 'default' : 'ghost'}
            onClick={() => setActiveView('dashboard')}
            className="flex items-center space-x-2"
          >
            <Target className="h-4 w-4" />
            <span>Dashboard</span>
          </Button>
          <Button
            variant={activeView === 'games' ? 'default' : 'ghost'}
            onClick={() => setActiveView('games')}
            className="flex items-center space-x-2"
          >
            <PlayCircle className="h-4 w-4" />
            <span>Games</span>
          </Button>
          <Button
            variant={activeView === 'bot' ? 'default' : 'ghost'}
            onClick={() => setActiveView('bot')}
            className="flex items-center space-x-2"
          >
            <Brain className="h-4 w-4" />
            <span>AI Tutor</span>
          </Button>
          <Button
            variant={activeView === 'progress' ? 'default' : 'ghost'}
            onClick={() => setActiveView('progress')}
            className="flex items-center space-x-2"
          >
            <BookOpen className="h-4 w-4" />
            <span>Progress</span>
          </Button>
        </div>

        {/* Main Content */}
        {renderDashboardContent()}
      </div>
    </div>
  );
};