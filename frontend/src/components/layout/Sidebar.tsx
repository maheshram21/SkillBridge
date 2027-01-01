import React from 'react';
import {
  LayoutDashboard,
  Cpu,
  Target,
  BookOpen,
  Compass,
  Send,
  FileCheck2,
  Users,
  BarChart3,
  TrendingUp,
  Workflow,
  Handshake,
  Briefcase,
  Award,
  FileText,
  Building2,
  GraduationCap,
  Sparkles,
} from 'lucide-react';
import { UserRole } from '../../types';

interface SidebarProps {
  currentRole: UserRole;
  currentView: string;
  onNavigate: (view: string) => void;
  isOpenMobile: boolean;
  onCloseMobile: () => void;
}

export const Sidebar: React.FC<SidebarProps> = ({
  currentRole,
  currentView,
  onNavigate,
  isOpenMobile,
  onCloseMobile,
}) => {
  // Navigation configs matching exact user specs
  const getNavItems = () => {
    switch (currentRole) {
      case 'admin': return [{ id: 'overview', label: 'Overview', icon: LayoutDashboard }];
      case 'student':
        return [
          { id: 'overview', label: 'Overview', icon: LayoutDashboard },
          { id: 'skills', label: 'My Skills', icon: Cpu },
          { id: 'gap', label: 'Skill Gap', icon: Target },
          { id: 'learning', label: 'Learning', icon: BookOpen },
          { id: 'opportunities', label: 'Opportunities', icon: Compass },
          { id: 'applications', label: 'Applications', icon: Send },
          { id: 'portfolio', label: 'Portfolio', icon: FileCheck2 },
        ];

      case 'academia':
      case 'university':
        return [
          { id: 'overview', label: 'Overview', icon: LayoutDashboard },
          { id: 'students', label: 'Students', icon: Users },
          { id: 'intelligence', label: 'Skill Intelligence', icon: BarChart3 },
          { id: 'demand', label: 'Industry Demand', icon: TrendingUp },
          { id: 'programs', label: 'Programs', icon: Workflow },
          { id: 'collaboration', label: 'Collaboration', icon: Handshake },
          { id: 'internships', label: 'Internships', icon: Briefcase },
          { id: 'placements', label: 'Placements', icon: Award },
          { id: 'reports', label: 'Reports', icon: FileText },
        ];

      case 'industry':
        return [
          { id: 'overview', label: 'Overview', icon: LayoutDashboard },
          { id: 'roles', label: 'Roles', icon: Briefcase },
          { id: 'candidates', label: 'Candidates', icon: Users },
          { id: 'applications', label: 'Applications', icon: Send },
          { id: 'training', label: 'Training', icon: BookOpen },
          { id: 'projects', label: 'Projects', icon: Workflow },
          { id: 'collaboration', label: 'Collaboration', icon: Handshake },
        ];

      case 'faculty':
        return [
          { id: 'overview', label: 'Overview', icon: LayoutDashboard },
          { id: 'students', label: 'Mentees', icon: Users },
          { id: 'verifications', label: 'Skill Verification', icon: FileCheck2 },
          { id: 'noc', label: 'NOC Approvals', icon: Award },
          { id: 'collaboration', label: 'Collaboration', icon: Handshake },
        ];

      default:
        return [];
    }
  };

  const navItems = getNavItems();

  const roleLabels: Record<string, string> = {
    student: 'Student Portal',
    admin: 'Administration',
    academia: 'Academia & Institutional Intelligence',
    university: 'Academia & Institutional Intelligence',
    industry: 'Industry Recruiter Portal',
    faculty: 'Faculty Advisory Console',
  };

  const sidebarContent = (
    <div className="flex flex-col h-full bg-[#FFFFFF] border-r border-[#E2E2DA] text-[#171717]">
      {/* Stakeholder Identity Banner */}
      <div className="p-4 border-b border-[#E2E2DA]">
        <div className="flex items-center justify-between">
          <div>
            <span className="text-[10px] font-mono uppercase tracking-wider text-[#737373] block font-semibold">
              Active Environment
            </span>
            <span className="text-xs font-bold text-[#171717]">
              {roleLabels[currentRole] || 'SkillBridge Ecosystem'}
            </span>
          </div>
          <span className="h-2 w-2 rounded-full bg-emerald-500 ring-2 ring-emerald-500/20" title="Account workspace" />
        </div>
      </div>

      {/* Navigation Links */}
      <div className="flex-1 overflow-y-auto p-3 space-y-1">
        {navItems.map((item) => {
          const Icon = item.icon;
          const isActive = currentView === item.id;

          return (
            <button
              key={item.id}
              id={`nav-${item.id}`}
              onClick={() => {
                onNavigate(item.id);
                onCloseMobile();
              }}
              className={`w-full flex items-center justify-between px-3 py-2.5 rounded text-xs font-medium transition-colors ${
                isActive
                  ? 'bg-[#171717] text-white font-semibold shadow-none'
                  : 'text-[#525252] hover:bg-[#F3F3EE] hover:text-slate-900'
              }`}
            >
              <div className="flex items-center gap-3">
                <Icon className={`h-4 w-4 ${isActive ? 'text-white' : 'text-[#737373]'}`} />
                <span>{item.label}</span>
              </div>
            </button>
          );
        })}
      </div>

      <div className="p-4 border-t border-slate-200 bg-slate-50 text-slate-600">
        <p className="text-xs font-medium leading-snug">Skills, learning and career opportunities</p>
      </div>
    </div>
  );

  return (
    <>
      {/* Desktop Sidebar */}
      <aside className="hidden lg:block w-64 shrink-0 sticky top-16 h-[calc(100vh-4rem)]">
        {sidebarContent}
      </aside>

      {/* Mobile Drawer */}
      {isOpenMobile && (
        <div className="lg:hidden fixed inset-0 z-50 flex">
          <div
            className="fixed inset-0 bg-black/70 backdrop-blur-xs"
            onClick={onCloseMobile}
          />
          <div className="relative w-72 max-w-[85vw] h-full shadow-2xl z-10 flex flex-col">
            {sidebarContent}
          </div>
        </div>
      )}
    </>
  );
};





