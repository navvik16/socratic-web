import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Progress } from "@/components/ui/progress";
import { Badge } from "@/components/ui/badge";
import { LineChart, Line, XAxis, YAxis, CartesianGrid, Tooltip, ResponsiveContainer, BarChart, Bar, PieChart, Pie, Cell } from 'recharts';
import { TrendingUp, Trophy, Clock, Target } from "lucide-react";

interface ProgressData {
  subject: string;
  score: number;
  improvement: number;
  timeSpent: number; // in hours
  gamesCompleted: number;
}

interface TimeSeriesData {
  date: string;
  score: number;
  engagement: number;
}

interface ProgressChartProps {
  studentName?: string;
  progressData: ProgressData[];
  timeSeriesData: TimeSeriesData[];
  overallStats: {
    totalScore: number;
    totalTimeSpent: number;
    gamesCompleted: number;
    weeklyImprovement: number;
  };
}

export const ProgressChart = ({ 
  studentName = "Student", 
  progressData, 
  timeSeriesData, 
  overallStats 
}: ProgressChartProps) => {
  const pieColors = ['hsl(var(--primary))', 'hsl(var(--secondary))', 'hsl(var(--accent))', 'hsl(var(--warning))'];

  return (
    <div className="space-y-6">
      {/* Overview Stats */}
      <div className="grid grid-cols-1 md:grid-cols-4 gap-4">
        <Card>
          <CardContent className="flex items-center p-4">
            <div className="gradient-primary p-2 rounded-lg mr-3">
              <Target className="h-5 w-5 text-white" />
            </div>
            <div>
              <p className="text-sm text-muted-foreground">Overall Score</p>
              <p className="text-2xl font-bold">{overallStats.totalScore}%</p>
            </div>
          </CardContent>
        </Card>

        <Card>
          <CardContent className="flex items-center p-4">
            <div className="gradient-secondary p-2 rounded-lg mr-3">
              <Clock className="h-5 w-5 text-white" />
            </div>
            <div>
              <p className="text-sm text-muted-foreground">Time Spent</p>
              <p className="text-2xl font-bold">{overallStats.totalTimeSpent}h</p>
            </div>
          </CardContent>
        </Card>

        <Card>
          <CardContent className="flex items-center p-4">
            <div className="gradient-accent p-2 rounded-lg mr-3">
              <Trophy className="h-5 w-5 text-white" />
            </div>
            <div>
              <p className="text-sm text-muted-foreground">Games Completed</p>
              <p className="text-2xl font-bold">{overallStats.gamesCompleted}</p>
            </div>
          </CardContent>
        </Card>

        <Card>
          <CardContent className="flex items-center p-4">
            <div className="gradient-primary p-2 rounded-lg mr-3">
              <TrendingUp className="h-5 w-5 text-white" />
            </div>
            <div>
              <p className="text-sm text-muted-foreground">Weekly Growth</p>
              <p className="text-2xl font-bold text-success">+{overallStats.weeklyImprovement}%</p>
            </div>
          </CardContent>
        </Card>
      </div>

      {/* Progress by Subject */}
      <Card>
        <CardHeader>
          <CardTitle className="flex items-center space-x-2">
            <span>Subject Performance</span>
            <Badge variant="outline">{studentName}</Badge>
          </CardTitle>
        </CardHeader>
        <CardContent>
          <div className="space-y-4">
            {progressData.map((subject, index) => (
              <div key={subject.subject} className="space-y-2">
                <div className="flex items-center justify-between">
                  <div className="flex items-center space-x-3">
                    <span className="font-medium">{subject.subject}</span>
                    <Badge 
                      variant={subject.improvement >= 0 ? "default" : "destructive"} 
                      className="text-xs"
                    >
                      {subject.improvement >= 0 ? '+' : ''}{subject.improvement}%
                    </Badge>
                  </div>
                  <div className="text-right text-sm text-muted-foreground">
                    <div>{subject.score}% • {subject.timeSpent}h • {subject.gamesCompleted} games</div>
                  </div>
                </div>
                <Progress value={subject.score} className="h-2" />
              </div>
            ))}
          </div>
        </CardContent>
      </Card>

      {/* Charts Grid */}
      <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
        {/* Performance Over Time */}
        <Card>
          <CardHeader>
            <CardTitle>Performance Trend</CardTitle>
          </CardHeader>
          <CardContent>
            <ResponsiveContainer width="100%" height={300}>
              <LineChart data={timeSeriesData}>
                <CartesianGrid strokeDasharray="3 3" />
                <XAxis dataKey="date" />
                <YAxis />
                <Tooltip />
                <Line 
                  type="monotone" 
                  dataKey="score" 
                  stroke="hsl(var(--primary))" 
                  strokeWidth={2}
                  name="Score %"
                />
                <Line 
                  type="monotone" 
                  dataKey="engagement" 
                  stroke="hsl(var(--secondary))" 
                  strokeWidth={2}
                  name="Engagement %"
                />
              </LineChart>
            </ResponsiveContainer>
          </CardContent>
        </Card>

        {/* Subject Distribution */}
        <Card>
          <CardHeader>
            <CardTitle>Time Distribution by Subject</CardTitle>
          </CardHeader>
          <CardContent>
            <ResponsiveContainer width="100%" height={300}>
              <PieChart>
                <Pie
                  data={progressData}
                  cx="50%"
                  cy="50%"
                  labelLine={false}
                  label={({ subject, timeSpent }) => `${subject}: ${timeSpent}h`}
                  outerRadius={80}
                  fill="#8884d8"
                  dataKey="timeSpent"
                >
                  {progressData.map((entry, index) => (
                    <Cell key={`cell-${index}`} fill={pieColors[index % pieColors.length]} />
                  ))}
                </Pie>
                <Tooltip />
              </PieChart>
            </ResponsiveContainer>
          </CardContent>
        </Card>

        {/* Games Completed by Subject */}
        <Card className="lg:col-span-2">
          <CardHeader>
            <CardTitle>Games Completed by Subject</CardTitle>
          </CardHeader>
          <CardContent>
            <ResponsiveContainer width="100%" height={250}>
              <BarChart data={progressData}>
                <CartesianGrid strokeDasharray="3 3" />
                <XAxis dataKey="subject" />
                <YAxis />
                <Tooltip />
                <Bar dataKey="gamesCompleted" fill="hsl(var(--primary))" radius={[4, 4, 0, 0]} />
              </BarChart>
            </ResponsiveContainer>
          </CardContent>
        </Card>
      </div>
    </div>
  );
};