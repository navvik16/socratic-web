import { Button } from "@/components/ui/button";
import { GraduationCap, User, LogOut, Menu, BookOpen, Brain, Trophy } from "lucide-react";
import { useState } from "react";

interface NavbarProps {
  userType?: 'student' | 'teacher' | null;
  userName?: string;
  onNavigate?: (path: string) => void;
  onLogout?: () => void;
}

export const Navbar = ({ userType = null, userName, onNavigate, onLogout }: NavbarProps) => {
  const [isMenuOpen, setIsMenuOpen] = useState(false);

  const handleNavigation = (path: string) => {
    onNavigate?.(path);
    setIsMenuOpen(false);
  };

  return (
    <nav className="sticky top-0 z-50 w-full border-b bg-background/95 backdrop-blur supports-[backdrop-filter]:bg-background/60">
      <div className="container mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex h-16 items-center justify-between">
          {/* Logo */}
          <div 
            className="flex items-center space-x-2 cursor-pointer"
            onClick={() => handleNavigation('/')}
          >
            <div className="gradient-primary p-2 rounded-lg">
              <GraduationCap className="h-6 w-6 text-white" />
            </div>
            <span className="text-xl font-bold bg-gradient-to-r from-primary to-secondary bg-clip-text text-transparent">
              EduPlatform
            </span>
          </div>

          {/* Desktop Navigation */}
          <div className="hidden md:flex items-center space-x-6">
            {userType && (
              <>
                <Button
                  variant="ghost"
                  onClick={() => handleNavigation(userType === 'student' ? '/student-dashboard' : '/teacher-dashboard')}
                  className="flex items-center space-x-2"
                >
                  <User className="h-4 w-4" />
                  <span>Dashboard</span>
                </Button>
                
                {userType === 'student' && (
                  <>
                    <Button
                      variant="ghost"
                      onClick={() => handleNavigation('/games')}
                      className="flex items-center space-x-2"
                    >
                      <Trophy className="h-4 w-4" />
                      <span>Games</span>
                    </Button>
                    <Button
                      variant="ghost"
                      onClick={() => handleNavigation('/socratic-bot')}
                      className="flex items-center space-x-2"
                    >
                      <Brain className="h-4 w-4" />
                      <span>AI Tutor</span>
                    </Button>
                  </>
                )}
                
                {userType === 'teacher' && (
                  <Button
                    variant="ghost"
                    onClick={() => handleNavigation('/progress')}
                    className="flex items-center space-x-2"
                  >
                    <BookOpen className="h-4 w-4" />
                    <span>Student Progress</span>
                  </Button>
                )}
              </>
            )}

            {/* User Section */}
            {userType ? (
              <div className="flex items-center space-x-4">
                <span className="text-sm text-muted-foreground">
                  Welcome, {userName || (userType === 'student' ? 'Student' : 'Teacher')}
                </span>
                <Button
                  variant="outline"
                  size="sm"
                  onClick={onLogout}
                  className="flex items-center space-x-2"
                >
                  <LogOut className="h-4 w-4" />
                  <span>Logout</span>
                </Button>
              </div>
            ) : (
              <div className="flex items-center space-x-3">
                <Button
                  variant="ghost"
                  onClick={() => handleNavigation('/login-student')}
                >
                  Student Login
                </Button>
                <Button
                  variant="default"
                  onClick={() => handleNavigation('/login-teacher')}
                >
                  Teacher Login
                </Button>
              </div>
            )}
          </div>

          {/* Mobile Menu Button */}
          <div className="md:hidden">
            <Button
              variant="ghost"
              size="sm"
              onClick={() => setIsMenuOpen(!isMenuOpen)}
            >
              <Menu className="h-5 w-5" />
            </Button>
          </div>
        </div>

        {/* Mobile Menu */}
        {isMenuOpen && (
          <div className="md:hidden py-4 border-t">
            <div className="flex flex-col space-y-3">
              {userType && (
                <>
                  <Button
                    variant="ghost"
                    onClick={() => handleNavigation(userType === 'student' ? '/student-dashboard' : '/teacher-dashboard')}
                    className="justify-start"
                  >
                    <User className="h-4 w-4 mr-2" />
                    Dashboard
                  </Button>
                  
                  {userType === 'student' && (
                    <>
                      <Button
                        variant="ghost"
                        onClick={() => handleNavigation('/games')}
                        className="justify-start"
                      >
                        <Trophy className="h-4 w-4 mr-2" />
                        Games
                      </Button>
                      <Button
                        variant="ghost"
                        onClick={() => handleNavigation('/socratic-bot')}
                        className="justify-start"
                      >
                        <Brain className="h-4 w-4 mr-2" />
                        AI Tutor
                      </Button>
                    </>
                  )}
                  
                  {userType === 'teacher' && (
                    <Button
                      variant="ghost"
                      onClick={() => handleNavigation('/progress')}
                      className="justify-start"
                    >
                      <BookOpen className="h-4 w-4 mr-2" />
                      Student Progress
                    </Button>
                  )}
                  
                  <div className="pt-2 border-t">
                    <p className="text-sm text-muted-foreground mb-2">
                      Welcome, {userName || (userType === 'student' ? 'Student' : 'Teacher')}
                    </p>
                    <Button
                      variant="outline"
                      onClick={onLogout}
                      className="justify-start w-full"
                    >
                      <LogOut className="h-4 w-4 mr-2" />
                      Logout
                    </Button>
                  </div>
                </>
              )}
              
              {!userType && (
                <>
                  <Button
                    variant="ghost"
                    onClick={() => handleNavigation('/login-student')}
                    className="justify-start"
                  >
                    Student Login
                  </Button>
                  <Button
                    variant="default"
                    onClick={() => handleNavigation('/login-teacher')}
                    className="justify-start"
                  >
                    Teacher Login
                  </Button>
                </>
              )}
            </div>
          </div>
        )}
      </div>
    </nav>
  );
};