'use client';

import Link from "next/link";

export default function Students() {
  const students = [
    { id: 1, name: "Juan Dela Cruz" },
    { id: 2, name: "Maria Santos" },
    { id: 3, name: "Pedro Reyes" },
  ];

  return (
    <div>
      <h1 className="text-lg font-bold mb-4">Students</h1>
      <ol className="mb-6 space-y-1">
        {students.map((student) => (
          <li key={student.id}>
            <Link 
              href={`/students/profile?id=${student.id}`}
              className="text-blue-600 hover:underline"
            >
              {student.id}. {student.name}
            </Link>
          </li>
        ))}
      </ol>
      <Link href="/students/profile" className="text-blue-600 hover:underline">[View Student Profile]</Link>
    </div>
  );
}
