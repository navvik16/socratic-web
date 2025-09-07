import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Badge } from "@/components/ui/badge";
import { Progress } from "@/components/ui/progress";
import { Play, Clock, Trophy, Star, Users } from "lucide-react";

interface GameCardProps {
  id: string;
  title: string;
  description: string;
  category: string;
  difficulty: 'Easy' | 'Medium' | 'Hard';
  duration: number; // in minutes
  playerCount?: string;
  rating: number;
  progress?: number; // percentage completed
  isCompleted?: boolean;
  onPlay: (gameId: string) => void;
}

export const GameCard = ({
  id,
  title,
  description,
  category,
  difficulty,
  duration,
  playerCount = "Single Player",
  rating,
  progress = 0,
  isCompleted = false,
  onPlay
}: GameCardProps) => {
  const getDifficultyColor = (diff: string) => {
    switch (diff) {
      case 'Easy': return 'bg-success text-success-foreground';
      case 'Medium': return 'bg-warning text-warning-foreground';
      case 'Hard': return 'bg-destructive text-destructive-foreground';
      default: return 'bg-muted text-muted-foreground';
    }
  };

  return (
    <Card className="group hover:shadow-educational transition-smooth cursor-pointer overflow-hidden">
      <CardHeader className="pb-3">
        <div className="flex items-start justify-between">
          <div className="flex-1">
            <CardTitle className="text-lg mb-1 group-hover:text-primary transition-smooth">
              {title}
            </CardTitle>
            <p className="text-sm text-muted-foreground line-clamp-2">
              {description}
            </p>
          </div>
          {isCompleted && (
            <div className="gradient-success p-1 rounded-full ml-2">
              <Trophy className="h-4 w-4 text-white" />
            </div>
          )}
        </div>

        <div className="flex flex-wrap gap-2 mt-3">
          <Badge variant="secondary" className="text-xs">
            {category}
          </Badge>
          <Badge className={`text-xs ${getDifficultyColor(difficulty)}`}>
            {difficulty}
          </Badge>
        </div>
      </CardHeader>

      <CardContent className="pt-0">
        {/* Game Stats */}
        <div className="flex items-center justify-between text-xs text-muted-foreground mb-4">
          <div className="flex items-center space-x-1">
            <Clock className="h-3 w-3" />
            <span>{duration} min</span>
          </div>
          <div className="flex items-center space-x-1">
            <Users className="h-3 w-3" />
            <span>{playerCount}</span>
          </div>
          <div className="flex items-center space-x-1">
            <Star className="h-3 w-3 fill-current text-yellow-500" />
            <span>{rating}</span>
          </div>
        </div>

        {/* Progress */}
        {progress > 0 && (
          <div className="mb-4">
            <div className="flex items-center justify-between text-xs mb-1">
              <span className="text-muted-foreground">Progress</span>
              <span className="font-medium">{Math.round(progress)}%</span>
            </div>
            <Progress value={progress} className="h-2" />
          </div>
        )}

        {/* Action Button */}
        <Button
          onClick={() => onPlay(id)}
          className="w-full group-hover:shadow-glow transition-spring"
          variant={isCompleted ? "outline" : "default"}
        >
          <Play className="h-4 w-4 mr-2" />
          {isCompleted ? 'Play Again' : progress > 0 ? 'Continue' : 'Start Game'}
        </Button>
      </CardContent>
    </Card>
  );
};