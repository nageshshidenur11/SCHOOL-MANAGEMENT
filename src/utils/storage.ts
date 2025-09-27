// Local storage utilities for school administration data

export interface Student {
  id: string;
  name: string;
  email: string;
  phone: string;
  class: string;
  section: string;
  rollNumber: string;
  dateOfBirth: string;
  address: string;
  parentName: string;
  parentPhone: string;
  admissionDate: string;
  status: 'active' | 'inactive';
}

export interface Teacher {
  id: string;
  name: string;
  email: string;
  phone: string;
  subject: string;
  qualification: string;
  experience: string;
  joiningDate: string;
  salary: number;
  status: 'active' | 'inactive';
}

export interface Class {
  id: string;
  name: string;
  section: string;
  teacher: string;
  students: number;
  subjects: string[];
  schedule: string;
}

export interface AttendanceRecord {
  id: string;
  studentId: string;
  date: string;
  status: 'present' | 'absent' | 'late';
  remarks?: string;
}

export interface Grade {
  id: string;
  studentId: string;
  subject: string;
  examType: string;
  marks: number;
  totalMarks: number;
  grade: string;
  date: string;
}

// Storage keys
const STORAGE_KEYS = {
  STUDENTS: 'school_students',
  TEACHERS: 'school_teachers',
  CLASSES: 'school_classes',
  ATTENDANCE: 'school_attendance',
  GRADES: 'school_grades',
  CURRENT_TAB: 'school_current_tab'
};

// Generic storage functions
export const getFromStorage = <T>(key: string, defaultValue: T): T => {
  try {
    const item = localStorage.getItem(key);
    return item ? JSON.parse(item) : defaultValue;
  } catch (error) {
    console.error(`Error reading from localStorage for key ${key}:`, error);
    return defaultValue;
  }
};

export const saveToStorage = <T>(key: string, data: T): void => {
  try {
    localStorage.setItem(key, JSON.stringify(data));
  } catch (error) {
    console.error(`Error saving to localStorage for key ${key}:`, error);
  }
};

// Student functions
export const getStudents = (): Student[] => {
  return getFromStorage(STORAGE_KEYS.STUDENTS, [
    {
      id: '1',
      name: 'Rahul Sharma',
      email: 'rahul.sharma@student.mdrs.edu',
      phone: '+91 9876543210',
      class: '10',
      section: 'A',
      rollNumber: '101',
      dateOfBirth: '2008-05-15',
      address: '123 Main Street, Makanur',
      parentName: 'Suresh Sharma',
      parentPhone: '+91 9876543211',
      admissionDate: '2023-04-01',
      status: 'active'
    },
    {
      id: '2',
      name: 'Priya Patel',
      email: 'priya.patel@student.mdrs.edu',
      phone: '+91 9876543212',
      class: '9',
      section: 'B',
      rollNumber: '201',
      dateOfBirth: '2009-03-22',
      address: '456 School Road, Makanur',
      parentName: 'Rajesh Patel',
      parentPhone: '+91 9876543213',
      admissionDate: '2023-04-01',
      status: 'active'
    }
  ]);
};

export const saveStudents = (students: Student[]): void => {
  saveToStorage(STORAGE_KEYS.STUDENTS, students);
};

export const addStudent = (student: Omit<Student, 'id'>): void => {
  const students = getStudents();
  const newStudent: Student = {
    ...student,
    id: Date.now().toString()
  };
  students.push(newStudent);
  saveStudents(students);
};

// Teacher functions
export const getTeachers = (): Teacher[] => {
  return getFromStorage(STORAGE_KEYS.TEACHERS, [
    {
      id: '1',
      name: 'Dr. Anjali Verma',
      email: 'anjali.verma@mdrs.edu',
      phone: '+91 9876543220',
      subject: 'Mathematics',
      qualification: 'M.Sc Mathematics, B.Ed',
      experience: '8 years',
      joiningDate: '2020-06-01',
      salary: 45000,
      status: 'active'
    },
    {
      id: '2',
      name: 'Prof. Rajesh Kumar',
      email: 'rajesh.kumar@mdrs.edu',
      phone: '+91 9876543221',
      subject: 'Physics',
      qualification: 'M.Sc Physics, B.Ed',
      experience: '12 years',
      joiningDate: '2018-04-15',
      salary: 52000,
      status: 'active'
    }
  ]);
};

export const saveTeachers = (teachers: Teacher[]): void => {
  saveToStorage(STORAGE_KEYS.TEACHERS, teachers);
};

// Class functions
export const getClasses = (): Class[] => {
  return getFromStorage(STORAGE_KEYS.CLASSES, [
    {
      id: '1',
      name: 'Class 10',
      section: 'A',
      teacher: 'Dr. Anjali Verma',
      students: 35,
      subjects: ['Mathematics', 'Physics', 'Chemistry', 'Biology', 'English'],
      schedule: 'Morning Shift (8:00 AM - 2:00 PM)'
    },
    {
      id: '2',
      name: 'Class 9',
      section: 'B',
      teacher: 'Prof. Rajesh Kumar',
      students: 32,
      subjects: ['Mathematics', 'Physics', 'Chemistry', 'Biology', 'English'],
      schedule: 'Morning Shift (8:00 AM - 2:00 PM)'
    }
  ]);
};

export const saveClasses = (classes: Class[]): void => {
  saveToStorage(STORAGE_KEYS.CLASSES, classes);
};

// Attendance functions
export const getAttendance = (): AttendanceRecord[] => {
  return getFromStorage(STORAGE_KEYS.ATTENDANCE, []);
};

export const saveAttendance = (attendance: AttendanceRecord[]): void => {
  saveToStorage(STORAGE_KEYS.ATTENDANCE, attendance);
};

// Grade functions
export const getGrades = (): Grade[] => {
  return getFromStorage(STORAGE_KEYS.GRADES, []);
};

export const saveGrades = (grades: Grade[]): void => {
  saveToStorage(STORAGE_KEYS.GRADES, grades);
};

// Current tab functions
export const getCurrentTab = (): string => {
  return getFromStorage(STORAGE_KEYS.CURRENT_TAB, 'dashboard');
};

export const saveCurrentTab = (tab: string): void => {
  saveToStorage(STORAGE_KEYS.CURRENT_TAB, tab);
};