"use client";
import { useEffect, useState } from "react";
import { useRouter } from "next/navigation";

interface Book {
  id: number;
  title: string;
  author: string;
}

export default function BooksPage() {
  const router = useRouter();
  const [books, setBooks] = useState<Book[]>([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    const token = localStorage.getItem("token");
    if (!token) {
      router.push("/login");
      return;
    }

    // Simulate fetching books
    setTimeout(() => {
      setBooks([
        { id: 1, title: "1984", author: "George Orwell" },
        { id: 2, title: "To Kill a Mockingbird", author: "Harper Lee" },
        { id: 3, title: "The Great Gatsby", author: "F. Scott Fitzgerald" },
      ]);
      setLoading(false);
    }, 500);
  }, [router]);

  if (loading) return <p className="text-center mt-10">Loading books...</p>;

  return (
    <div className="p-8">
      <h1 className="text-2xl font-bold mb-4">Books List</h1>
      <ul className="space-y-2">
        {books.map((book) => (
          <li key={book.id} className="border p-2 rounded">
            <strong>{book.title}</strong> by {book.author}
          </li>
        ))}
      </ul>
    </div>
  );
}
