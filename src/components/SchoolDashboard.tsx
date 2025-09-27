import React, { useState } from "react";
import {
  LayoutDashboard,
  Users,
  GraduationCap,
  CalendarClock,
  BookOpen,
  TrendingUp,
  Home,
  DollarSign,
  FileText,
  ChevronDown,
  ChevronRight,
  Search,
  Bell,
  Settings,
  LogOut,
  Menu,
  X,
  UserPlus,
  Calendar,
  Award,
  Building2,
} from "lucide-react";
import useUser from "../utils/useUser";
import { getCurrentUser, isHost, logout } from "../utils/auth";
import { getCurrentTab, saveCurrentTab } from "../utils/storage";
import Students from "./Students";
import Teachers from "./Teachers";
import AdmissionForm from "./Applications/AdmissionForm";
import ApplicationsList from "./Applications/ApplicationsList";
import LoginForm from "./Auth/LoginForm";
import RegisterForm from "./Auth/RegisterForm";

export default function SchoolDashboard() {
  const { data: user, loading: userLoading } = useUser();
  const [authMode, setAuthMode] = useState<'login' | 'register'>('login');
  const [sidebarOpen, setSidebarOpen] = useState(false);
  const [currentTab, setCurrentTab] = useState(getCurrentTab());
  const [expandedMenus, setExpandedMenus] = useState({
    students: false,
    teachers: false,
    classes: false,
    attendance: false,
    grades: false,
    hostel: false,
    finance: true,
    reports: false,
  });

  const currentUser = getCurrentUser();
  const isHostUser = isHost(currentUser);

  const toggleMenu = (menu: string) => {
    setExpandedMenus((prev) => ({
      ...prev,
      [menu]: !prev[menu],
    }));
  };

  const handleTabChange = (tab: string) => {
    setCurrentTab(tab);
    saveCurrentTab(tab);
    setSidebarOpen(false); // Close mobile sidebar when navigating
  };

  const handleLogin = (user: any) => {
    window.location.reload(); // Refresh to update user state
  };

  const handleLogout = () => {
    logout();
    window.location.reload();
  };

  const dashboardStats = [
    {
      title: "Total Students",
      value: "1,247",
      change: "+12% from last month",
      positive: true,
      icon: Users,
      color: "bg-[#4F8BFF]",
    },
    {
      title: "Active Teachers",
      value: "89",
      change: "+2 new this month",
      positive: true,
      icon: GraduationCap,
      color: "bg-[#10B981]",
    },
    {
      title: "Classes Today",
      value: "156",
      change: "Regular schedule",
      positive: true,
      icon: BookOpen,
      color: "bg-[#F59E0B]",
    },
    {
      title: "Attendance Rate",
      value: "94.5%",
      change: "+1.2% from yesterday",
      positive: true,
      icon: CalendarClock,
      color: "bg-[#8B5CF6]",
    },
  ];

  const recentActivities = [
    {
      type: "New Admission",
      description: "Rahul Sharma admitted to Class 10-A",
      time: "2 hours ago",
      icon: UserPlus,
    },
    {
      type: "Fee Payment",
      description: "Class 9-B - 25 students paid monthly fees",
      time: "4 hours ago",
      icon: DollarSign,
    },
    {
      type: "Exam Schedule",
      description: "Mid-term exams scheduled for next week",
      time: "6 hours ago",
      icon: Calendar,
    },
    {
      type: "Achievement",
      description: "Science Olympiad - 5 students qualified",
      time: "1 day ago",
      icon: Award,
    },
  ];

  const menuItems = [
    {
      icon: LayoutDashboard,
      label: "Dashboard",
      active: currentTab === 'dashboard',
      hasChildren: false,
      tab: "dashboard",
    },
    {
      icon: Users,
      label: "Students",
      active: currentTab === 'students',
      hasChildren: true,
      key: "students",
      children: [
        { label: "All Students", active: currentTab === 'students', tab: "students" },
        { label: "Apply Admission", active: currentTab === 'apply-admission', tab: "apply-admission" },
        { label: "Applications", active: currentTab === 'applications', tab: "applications" },
        {
          label: "Student Profiles",
          active: false,
          tab: "student-profiles",
        },
        { label: "Academic Records", active: false, tab: "academic-records" },
      ],
    },
    {
      icon: GraduationCap,
      label: "Teachers",
      active: currentTab === 'teachers',
      hasChildren: true,
      key: "teachers",
      children: [
        { label: "All Teachers", active: currentTab === 'teachers', tab: "teachers" },
        {
          label: "Teacher Profiles",
          active: false,
          tab: "teacher-profiles",
        },
        { label: "Assignments", active: false, tab: "assignments" },
        { label: "Performance", active: false, tab: "teacher-performance" },
      ],
    },
    {
      icon: BookOpen,
      label: "Classes",
      active: currentTab === 'classes',
      hasChildren: true,
      key: "classes",
      children: [
        { label: "Class Schedule", active: currentTab === 'classes', tab: "classes" },
        { label: "Subjects", active: false, tab: "subjects" },
        { label: "Timetable", active: false, tab: "timetable" },
        { label: "Room Allocation", active: false, tab: "rooms" },
      ],
    },
    {
      icon: CalendarClock,
      label: "Attendance",
      active: currentTab === 'attendance',
      hasChildren: true,
      key: "attendance",
      children: [
        { label: "Daily Attendance", active: currentTab === 'attendance', tab: "attendance" },
        {
          label: "Attendance Reports",
          active: false,
          tab: "attendance-reports",
        },
        { label: "Leave Requests", active: false, tab: "leave-requests" },
      ],
    },
    {
      icon: TrendingUp,
      label: "Grades",
      active: currentTab === 'grades',
      hasChildren: true,
      key: "grades",
      children: [
        { label: "Grade Entry", active: currentTab === 'grades', tab: "grades" },
        { label: "Report Cards", active: false, tab: "report-cards" },
        { label: "Exam Results", active: false, tab: "exam-results" },
        {
          label: "Academic Analytics",
          active: false,
          tab: "academic-analytics",
        },
      ],
    },
    {
      icon: Home,
      label: "Hostel",
      active: currentTab === 'hostel',
      hasChildren: true,
      key: "hostel",
      children: [
        { label: "Room Allocation", active: false, tab: "hostel-rooms" },
        { label: "Meal Planning", active: false, tab: "meal-planning" },
        {
          label: "Visitor Management",
          active: false,
          tab: "visitor-management",
        },
        { label: "Leave Management", active: false, tab: "hostel-leaves" },
      ],
    },
    {
      icon: DollarSign,
      label: "Finance",
      active: currentTab === 'finance',
      hasChildren: true,
      key: "finance",
      children: [
        { label: "Fee Management", active: false, tab: "fee-management" },
        { label: "Payment Tracking", active: false, tab: "payment-tracking" },
        { label: "Scholarships", active: false, tab: "scholarships" },
        { label: "Financial Reports", active: false, tab: "financial-reports" },
      ],
    },
    {
      icon: FileText,
      label: "Reports",
      active: currentTab === 'reports',
      hasChildren: true,
      key: "reports",
      children: [
        { label: "Academic Reports", active: false, tab: "academic-reports" },
        {
          label: "Attendance Reports",
          active: false,
          tab: "attendance-reports",
        },
        {
          label: "Financial Reports",
          active: false,
          tab: "financial-reports",
        },
        { label: "Custom Reports", active: false, tab: "custom-reports" },
      ],
    },
  ];

  const bottomMenuItems = [
    {
      icon: Settings,
      label: "Settings",
      hasChildren: false,
      tab: "settings",
    },
    { icon: LogOut, label: "Log Out", isLogout: true, onClick: handleLogout },
  ];

  // Show login prompt if not authenticated
  if (userLoading) {
    return (
      <div className="min-h-screen bg-[#F7F8FA] flex items-center justify-center">
        <div className="text-center">
          <div className="w-16 h-16 border-4 border-[#4F8BFF] border-t-transparent rounded-full animate-spin mx-auto mb-4"></div>
          <p className="text-[#536081]">Loading...</p>
        </div>
      </div>
    );
  }

  if (!user) {
    if (authMode === 'login') {
      return (
        <LoginForm
          onLogin={handleLogin}
          onSwitchToRegister={() => setAuthMode('register')}
        />
      );
    } else {
      return (
        <RegisterForm
          onRegister={handleLogin}
          onSwitchToLogin={() => setAuthMode('login')}
        />
      );
    }
  }

  const renderContent = () => {
    switch (currentTab) {
      case 'students':
        return <Students />;
      case 'teachers':
        return <Teachers />;
      case 'apply-admission':
        return <AdmissionForm onBack={() => handleTabChange('dashboard')} />;
      case 'applications':
        return <ApplicationsList />;
      case 'classes':
        return <div className="p-6"><h1 className="text-3xl font-bold">Classes</h1><p>Classes management coming soon...</p></div>;
      case 'attendance':
        return <div className="p-6"><h1 className="text-3xl font-bold">Attendance</h1><p>Attendance tracking coming soon...</p></div>;
      case 'grades':
        return <div className="p-6"><h1 className="text-3xl font-bold">Grades</h1><p>Grade management coming soon...</p></div>;
      case 'reports':
        return <div className="p-6"><h1 className="text-3xl font-bold">Reports</h1><p>Reports generation coming soon...</p></div>;
      case 'settings':
        return <div className="p-6"><h1 className="text-3xl font-bold">Settings</h1><p>Settings panel coming soon...</p></div>;
      default:
        return (
          <main className="p-6">
            {/* Page Title */}
            <div className="mb-8">
              <h1 className="text-[#07111F] dark:text-[#E5E5E5] font-bold text-3xl mb-2">
                Welcome to Moorarji Desai Residential School, {user.name}
              </h1>
              <p className="text-[#8A94A7] dark:text-[#A0A0A0] text-lg">
                Makanur Campus - Academic Year 2024-25 | Role: {isHostUser ? 'Administrator' : 'User'}
              </p>
            </div>

            {/* Statistics Cards */}
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6 mb-8">
              {dashboardStats.map((stat, index) => (
                <div
                  key={index}
                  className="bg-white dark:bg-[#1E1E1E] rounded-xl border border-[#EDF0F4] dark:border-[#333333] p-6 shadow-sm"
                >
                  <div className="flex items-center justify-between mb-4">
                    <div
                      className={`w-12 h-12 ${stat.color} rounded-lg flex items-center justify-center`}
                    >
                      <stat.icon className="text-white" size={24} />
                    </div>
                  </div>
                  <h3 className="text-[#8A94A7] dark:text-[#A0A0A0] text-sm font-medium mb-1">
                    {stat.title}
                  </h3>
                  <p className="text-[#07111F] dark:text-[#E5E5E5] text-2xl font-bold mb-2">
                    {stat.value}
                  </p>
                  <p
                    className={`text-sm ${
                      stat.positive
                        ? "text-[#10B981] dark:text-[#4ADE80]"
                        : "text-[#E12929] dark:text-[#FF6B6B]"
                    }`}
                  >
                    {stat.change}
                  </p>
                </div>
              ))}
            </div>

            <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
              {/* Recent Activities */}
              <div className="lg:col-span-2 bg-white dark:bg-[#1E1E1E] rounded-xl border border-[#EDF0F4] dark:border-[#333333] p-6 shadow-sm">
                <h2 className="text-[#07111F] dark:text-[#E5E5E5] font-bold text-xl mb-6">
                  Recent Activities
                </h2>
                <div className="space-y-4">
                  {recentActivities.map((activity, index) => (
                    <div key={index} className="flex items-start space-x-4">
                      <div className="w-10 h-10 bg-[#F1F5FF] dark:bg-[#2A2A2A] rounded-lg flex items-center justify-center flex-shrink-0">
                        <activity.icon
                          className="text-[#4F8BFF] dark:text-[#5B94FF]"
                          size={20}
                        />
                      </div>
                      <div className="flex-1">
                        <p className="text-[#07111F] dark:text-[#E5E5E5] font-medium">
                          {activity.type}
                        </p>
                        <p className="text-[#8A94A7] dark:text-[#A0A0A0] text-sm">
                          {activity.description}
                        </p>
                        <p className="text-[#8A94A7] dark:text-[#A0A0A0] text-xs mt-1">
                          {activity.time}
                        </p>
                      </div>
                    </div>
                  ))}
                </div>
              </div>

              {/* Quick Actions */}
              <div className="bg-white dark:bg-[#1E1E1E] rounded-xl border border-[#EDF0F4] dark:border-[#333333] p-6 shadow-sm">
                <h2 className="text-[#07111F] dark:text-[#E5E5E5] font-bold text-xl mb-6">
                  Quick Actions
                </h2>
                <div className="space-y-3">
                  {isHostUser ? (
                    <button
                      onClick={() => handleTabChange("students")}
                      className="w-full flex items-center px-4 py-3 bg-[#4F8BFF] text-white rounded-lg hover:bg-[#3D6FE5] transition-colors"
                    >
                      <UserPlus size={20} className="mr-3" />
                      <span>Manage Students</span>
                    </button>
                  ) : (
                    <button
                      onClick={() => handleTabChange("apply-admission")}
                      className="w-full flex items-center px-4 py-3 bg-[#4F8BFF] text-white rounded-lg hover:bg-[#3D6FE5] transition-colors"
                    >
                      <UserPlus size={20} className="mr-3" />
                      <span>Apply for Admission</span>
                    </button>
                  )}
                  <button
                    onClick={() => handleTabChange("applications")}
                    className="w-full flex items-center px-4 py-3 bg-[#F1F5FF] dark:bg-[#2A2A2A] text-[#4F8BFF] dark:text-[#5B94FF] rounded-lg hover:bg-[#E8F0FF] dark:hover:bg-[#333333] transition-colors"
                  >
                    <FileText size={20} className="mr-3" />
                    <span>{isHostUser ? 'Review Applications' : 'My Applications'}</span>
                  </button>
                  <button
                    onClick={() => handleTabChange("attendance")}
                    className="w-full flex items-center px-4 py-3 bg-[#F1F5FF] dark:bg-[#2A2A2A] text-[#4F8BFF] dark:text-[#5B94FF] rounded-lg hover:bg-[#E8F0FF] dark:hover:bg-[#333333] transition-colors"
                  >
                    <CalendarClock size={20} className="mr-3" />
                    <span>Mark Attendance</span>
                  </button>
                  <button
                    onClick={() => handleTabChange("grades")}
                    className="w-full flex items-center px-4 py-3 bg-[#F1F5FF] dark:bg-[#2A2A2A] text-[#4F8BFF] dark:text-[#5B94FF] rounded-lg hover:bg-[#E8F0FF] dark:hover:bg-[#333333] transition-colors"
                  >
                    <TrendingUp size={20} className="mr-3" />
                    <span>Enter Grades</span>
                  </button>
                </div>
              </div>
            </div>
          </main>
        );
    }
  };
  return (
    <div className="min-h-screen bg-[#F7F8FA] dark:bg-[#121212] font-['Inter']">
      {/* Mobile Sidebar Overlay */}
      {sidebarOpen && (
        <div
          className="fixed inset-0 bg-black bg-opacity-50 dark:bg-black dark:bg-opacity-70 z-40 md:hidden"
          onClick={() => setSidebarOpen(false)}
        />
      )}

      {/* Sidebar */}
      <div
        className={`fixed left-0 top-0 h-full bg-white dark:bg-[#1E1E1E] border-r border-[#EDF0F4] dark:border-[#333333] z-50 transition-all duration-300 ease-in-out w-64 flex flex-col ${
          sidebarOpen ? "translate-x-0" : "-translate-x-full"
        } md:translate-x-0`}
      >
        {/* Logo */}
        <div className="flex items-center h-16 px-4 border-b border-[#EDF0F4] dark:border-[#333333] flex-shrink-0">
          <div className="flex items-center space-x-3">
            <div className="w-10 h-10 bg-[#4F8BFF] dark:bg-[#5B94FF] rounded-lg flex items-center justify-center">
              <GraduationCap className="text-white" size={24} />
            </div>
            <div>
              <span className="text-[#07111F] dark:text-[#E5E5E5] font-bold text-lg block leading-tight">
                MDRS
              </span>
              <span className="text-[#536081] dark:text-[#A0A0A0] text-xs">
                Makanur
              </span>
            </div>
          </div>
          <button
            onClick={() => setSidebarOpen(false)}
            className="ml-auto md:hidden p-1 rounded hover:bg-[#F5F7FB] dark:hover:bg-[#333333] transition-colors"
          >
            <X size={24} className="text-[#536081] dark:text-[#A0A0A0]" />
          </button>
        </div>

        {/* Navigation */}
        <nav className="flex-1 px-3 py-4 space-y-1 overflow-y-auto">
          {menuItems.map((item, index) => (
            <div key={index}>
              <button
                onClick={() => {
                  if (item.hasChildren) {
                    toggleMenu(item.key!);
                  } else if (item.href) {
                    handleTabChange(item.tab);
                  }
                }}
                className={`w-full flex items-center px-3 py-2.5 text-sm font-medium rounded-lg transition-colors ${
                  item.active
                    ? "bg-[#4F8BFF] dark:bg-[#5B94FF] text-white"
                    : "text-[#536081] dark:text-[#B0B0B0] hover:bg-[#F1F5FF] dark:hover:bg-[#2A2A2A] hover:text-[#4F8BFF] dark:hover:text-[#5B94FF]"
                }`}
              >
                <item.icon size={20} className="mr-3" />
                <span className="flex-1 text-left">{item.label}</span>
                {item.hasChildren && (
                  <ChevronDown
                    size={16}
                    className={`transition-transform duration-200 ${
                      expandedMenus[item.key as keyof typeof expandedMenus] ? "rotate-180" : ""
                    }`}
                  />
                )}
              </button>

              {item.hasChildren && expandedMenus[item.key as keyof typeof expandedMenus] && item.children && (
                <div className="ml-4 mt-1 space-y-1">
                  {item.children.map((child, childIndex) => (
                    <button
                      key={childIndex}
                      onClick={() => {
                        if (child.tab) {
                          handleTabChange(child.tab);
                        }
                      }}
                      className={`w-full flex items-center px-3 py-2 text-sm rounded-lg transition-colors ${
                        child.active
                          ? "bg-[#4F8BFF] dark:bg-[#5B94FF] text-white"
                          : "text-[#536081] dark:text-[#B0B0B0] hover:bg-[#F1F5FF] dark:hover:bg-[#2A2A2A] hover:text-[#4F8BFF] dark:hover:text-[#5B94FF]"
                      }`}
                    >
                      <span className="ml-4">{child.label}</span>
                    </button>
                  ))}
                </div>
              )}
            </div>
          ))}
        </nav>

        {/* Bottom Menu */}
        <div className="border-t border-[#EDF0F4] dark:border-[#333333] p-3 space-y-1 flex-shrink-0">
          {bottomMenuItems.map((item, index) => (
            <button
              key={index}
              onClick={() => {
                if (item.isLogout) {
                  item.onClick?.();
                } else if (item.tab) {
                  handleTabChange(item.tab);
                }
              }}
              className={`w-full flex items-center px-3 py-2.5 text-sm font-medium rounded-lg transition-colors ${
                item.isLogout
                  ? "text-[#E12929] dark:text-[#FF6B6B] hover:bg-[#FFEDED] dark:hover:bg-[#331111]"
                  : "text-[#536081] dark:text-[#B0B0B0] hover:bg-[#F1F5FF] dark:hover:bg-[#2A2A2A] hover:text-[#4F8BFF] dark:hover:text-[#5B94FF]"
              }`}
            >
              <item.icon size={20} className="mr-3" />
              <span className="flex-1 text-left">{item.label}</span>
            </button>
          ))}
        </div>
      </div>

      {/* Main Content */}
      <div className="md:ml-64">
        {/* Top Bar */}
        <header className="h-16 bg-white dark:bg-[#1E1E1E] border-b border-[#EDF0F4] dark:border-[#333333] flex items-center justify-between px-4 md:px-6 sticky top-0 z-30 shadow-sm">
          <div className="flex items-center space-x-4">
            <button
              onClick={() => setSidebarOpen(true)}
              className="md:hidden p-1 rounded hover:bg-[#F5F7FB] dark:hover:bg-[#333333] transition-colors"
            >
              <Menu size={24} className="text-[#536081] dark:text-[#A0A0A0]" />
            </button>

            <div className="relative">
              <Search
                size={20}
                className="absolute left-3 top-1/2 transform -translate-y-1/2 text-[#8A94A7] dark:text-[#808080]"
              />
              <input
                type="text"
                placeholder="Search students, teachers, classes..."
                className="w-72 pl-10 pr-4 py-2 bg-white dark:bg-[#2A2A2A] border border-[#E1E6ED] dark:border-[#404040] rounded-lg text-sm text-[#07111F] dark:text-[#E5E5E5] placeholder-[#8A94A7] dark:placeholder-[#808080] focus:outline-none focus:ring-2 focus:ring-[#4F8BFF] dark:focus:ring-[#5B94FF] focus:border-[#4F8BFF] dark:focus:border-[#5B94FF]"
              />
            </div>
          </div>

          <div className="flex items-center space-x-3">
            <button className="relative p-2 bg-white dark:bg-[#2A2A2A] border border-[#E1E6ED] dark:border-[#404040] rounded-lg hover:bg-[#F5F7FB] dark:hover:bg-[#333333] transition-colors">
              <Bell size={20} className="text-[#536081] dark:text-[#A0A0A0]" />
              <span className="absolute -top-1 -right-1 w-2 h-2 bg-[#E12929] dark:bg-[#FF6B6B] rounded-full"></span>
            </button>
            <div className="w-8 h-8 bg-[#4F8BFF] rounded-full flex items-center justify-center text-white font-semibold text-sm">
              {user?.email?.[0]?.toUpperCase() || "A"}
            </div>
          </div>
        </header>

        {/* Page Content */}
        {renderContent()}
      </div>
    </div>
  );
}