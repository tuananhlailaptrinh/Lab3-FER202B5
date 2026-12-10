import { useEffect, useMemo, useState } from "react";
import { useSearchParams } from "react-router-dom";
import StudentCard from "../components/StudentCard";
import Pagination from "../components/Pagination";

const PAGE_SIZE = 5;

function Students({ students, favoriteIds, onToggleFavorite }) {
  const [searchParams, setSearchParams] = useSearchParams();
  const [currentPage, setCurrentPage] = useState(1);
  const search = searchParams.get("search") || "";
  const major = searchParams.get("major") || "All";
  const sort = searchParams.get("sort") || "default";

  const updateParam = (key, value) => {
    const next = new URLSearchParams(searchParams);
    if (!value || value === "All" || value === "default") next.delete(key);
    else next.set(key, value);
    setSearchParams(next);

  const filteredStudents = useMemo(() => {
    const keyword = search.trim().toLowerCase();
    let result = students.filter((student) => {
      const matchesName = !keyword || student.name.toLowerCase().includes(keyword);
      const matchesMajor = major === "All" || student.major === major;
      return matchesName && matchesMajor;
    });

    if (sort === "low-high") result = [...result].sort((a, b) => a.gpa - b.gpa);
    if (sort === "high-low") result = [...result].sort((a, b) => b.gpa - a.gpa);
    if (sort === "default") {
      result = [...result].sort((a, b) => students.indexOf(a) - students.indexOf(b));
    }

    return result;
  }, [students, search, major, sort]);

  useEffect(() => setCurrentPage(1), [search, major, sort]);

  const totalPages = Math.ceil(filteredStudents.length / PAGE_SIZE);
  const safePage = Math.min(currentPage, Math.max(totalPages, 1));
  const pageStudents = filteredStudents.slice(
    (safePage - 1) * PAGE_SIZE,
    safePage * PAGE_SIZE
  );
  return (
    <main style={{ maxWidth: "1000px", margin: "30px auto", padding: "0 16px" }}>
      <header>
        <h1>Student Management System</h1>
      </header>

      <section style={{ display: "flex", gap: "10px", margin: "20px 0" }}>
        <input
          type="search"
          value={search}
          onChange={(event) => updateParam("search", event.target.value)}
          placeholder="Search by name"
          style={{ flex: 2, padding: "8px" }}
        />
        <select
          value={major}
          onChange={(event) => updateParam("major", event.target.value)}
          style={{ flex: 1, padding: "8px" }}
        >
          <option>All</option>
          <option>SE</option>
          <option>BA</option>
          <option>MC</option>
        </select>
        <select
          value={sort}
          onChange={(event) => updateParam("sort", event.target.value)}
          style={{ flex: 1, padding: "8px" }}
        >
          <option value="default">Default</option>
          <option value="low-high">Low to High</option>
          <option value="high-low">High to Low</option>
        </select>
      </section>
      <div style={{ marginBottom: "12px" }}>
        <strong>{filteredStudents.length}</strong> students
      </div>
      <section>
        {pageStudents.map((student) => (
          <StudentCard
            key={student.id}
            student={student}
            favorite={favoriteIds.includes(student.id)}
            onToggleFavorite={onToggleFavorite}
          />
        ))}
        {pageStudents.length === 0 && (
          <p>No students match your search.</p>
        )}
      </section>
      <Pagination currentPage={safePage} totalPages={totalPages} onPageChange={setCurrentPage} />
    </main>
  );
}

export default Students;
