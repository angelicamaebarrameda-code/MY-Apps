'use client';

import Link from "next/link";
import { useSearchParams } from "next/navigation";

interface StudentDetails {
  id: number;
  name: string;
  email: string;
  course: string;
  year: string;
}

const studentDatabase: Record<string, StudentDetails> = {
  '1': {
    id: 1,
    name: "Juan Dela Cruz",
    email: "juan.delacruz@school.edu",
    course: "Computer Science",
    year: "3rd Year"
  },
  '2': {
    id: 2,
    name: "Maria Santos",
    email: "maria.santos@school.edu",
    course: "Information Technology",
    year: "2nd Year"
  },
  '3': {
    id: 3,
    name: "Pedro Reyes",
    email: "pedro.reyes@school.edu",
    course: "Software Engineering",
    year: "4th Year"
  }
};

export default function StudentProfile() {
  const searchParams = useSearchParams();
  const studentId = searchParams.get('id') || '1';
  const student = studentDatabase[studentId];

  if (!student) {
    return (
      <div>
        <h1 className="text-lg font-bold mb-4 text-red-600">Student Not Found</h1>
        <Link href="/students" className="text-blue-600 hover:underline">Back to Students</Link>
      </div>
    );
  }

  return (
    <div>
      <h1 className="text-lg font-bold mb-4 text-blue-600">Student Profile</h1>
      <div className="mb-6 space-y-2">
        <p><strong>Name:</strong> {student.name}</p>
        <p><strong>Email:</strong> {student.email}</p>
        <p><strong>Course:</strong> {student.course}</p>
        <p><strong>Year:</strong> {student.year}</p>
      </div>
      <Link href="/students" className="text-blue-600 hover:underline">Back to Students</Link>
    </div>
  );
}
