import { useState } from "react";
import {
  BrowserRouter,
  Link,
  Route,
  Routes,
  useParams,
} from "react-router-dom";
import {
  Badge,
  Button,
  Card,
  Container,
  Form,
  Nav,
  Navbar,
  Pagination,
  Row,
  Col,
  Table,
} from "react-bootstrap";
import "bootstrap/dist/css/bootstrap.min.css";
import students from "./data/students";

function Header({ favoriteCount }) {
  return (
    <Navbar style={{ backgroundColor: "orange", padding: "10px 0" }}>
      <Container>
        <Navbar.Brand
          as={Link}
          to="/"
          style={{ color: "black" }}
        >
          Student Management System
        </Navbar.Brand>

        <Nav style={{ gap: "12px" }}>
          <Nav.Link as={Link} to="/" style={{ color: "#ffffff" }}>Home</Nav.Link>
          <Nav.Link as={Link} to="/students" style={{ color: "#ffffff" }}>Students</Nav.Link>
          <Badge
            bg="light"
            text="dark"
            style={{ display: "flex", alignItems: "center", fontSize: "14px", border: "1px solid #777", borderRadius: "0" }}
          >
            &#9733; {favoriteCount}
          </Badge>
        </Nav>
      </Container>
    </Navbar>
  );
}

function Home({ favoriteCount }) {
  let se = 0;
  let ba = 0;
  let mc = 0;

  for (let i = 0; i < students.length; i++) {
    if (students[i].major === "SE") se++;
    if (students[i].major === "BA") ba++;
    if (students[i].major === "MC") mc++;
  }

  return (
    <Container style={{ paddingTop: "43px", textAlign: "left" }}>
      <h1 style={{ color: "#343a40", marginBottom: "10px" }}>
        Student Management
      </h1>
      <p style={{ color: "#6c757d", marginBottom: "37px", marginLeft: "17px" }}>
        Manage and explore student information.
      </p>

      <Row style={{ marginBottom: "30px" }}>
        {[
          ["Total", students.length],
          ["SE", se],
          ["BA", ba],
          ["MC", mc],
          ["Favorite", favoriteCount],
        ].map(function (item) {
          return (
            <Col
              key={item[0]}
              xs={6}
              md
              style={{ marginTop: item[0] === "SE" ? "12px" : item[0] === "MC" ? "20px" : "0" }}
            >
              <Card style={{ borderRadius: "0", border: "2px solid #777" }}>
                <Card.Body style={{ padding: item[0] === "BA" ? "24px 12px" : "16px 12px" }}>
                  <h3 style={{ color: "#343a40", margin: 0 }}>{item[1]}</h3>
                  <span style={{ color: "#6c757d" }}>{item[0]}</span>
                </Card.Body>
              </Card>
            </Col>
          );
        })}
      </Row>

      <Button
        as={Link}
        to="/students"
        variant="light"
        style={{
          marginLeft: "28px",
          backgroundColor: "#e5e5e5",
          color: "#111",
          border: "2px outset #777",
          borderRadius: "0",
          boxShadow: "2px 2px #999",
        }}
      >
        View Student List
      </Button>
    </Container>
  );
}

function StudentList({ favorites, toggleFavorite }) {
  const [searchText, setSearchText] = useState("");
  const [major, setMajor] = useState("All");
  const [sort, setSort] = useState("default");
  const [page, setPage] = useState(1);

  let result = students.filter(function (student) {
    let name = student.name.toLowerCase();
    let search = searchText.toLowerCase();
    return name.includes(search);
  });

  if (major !== "All") {
    result = result.filter(function (student) {
      return student.major === major;
    });
  }

  if (sort === "low") {
    result = [...result].sort(function (a, b) {
      return a.gpa - b.gpa;
    });
  }

  if (sort === "high") {
    result = [...result].sort(function (a, b) {
      return b.gpa - a.gpa;
    });
  }

  const pageSize = 5;
  const totalPages = Math.ceil(result.length / pageSize);
  const start = (page - 1) * pageSize;
  const studentsOnPage = result.slice(start, start + pageSize);

  function changeSearch(event) {
    setSearchText(event.target.value);
    setPage(1);
  }

  function changeMajor(event) {
    setMajor(event.target.value);
    setPage(1);
  }

  function changeSort(event) {
    setSort(event.target.value);
    setPage(1);
  }

  return (
    <Container style={{ paddingTop: "35px", paddingBottom: "50px" }}>
      <h1 style={{ marginBottom: "20px" }}>Students</h1>

      <Row style={{ marginBottom: "15px" }}>
        <Col md={6} style={{ marginBottom: "10px", marginTop: "3px" }}>
          <Form.Control
            type="text"
            placeholder="Search name..."
            value={searchText}
            onChange={changeSearch}
          />
        </Col>
        <Col md={3} style={{ marginBottom: "10px", marginTop: "13px" }}>
          <Form.Select value={major} onChange={changeMajor}>
            <option value="All">All Majors</option>
            <option value="SE">SE</option>
            <option value="BA">BA</option>
            <option value="MC">MC</option>
          </Form.Select>
        </Col>
        <Col md={3}>
          <Form.Select value={sort} onChange={changeSort}>
            <option value="default">GPA: Default</option>
            <option value="low">GPA: Low to High</option>
            <option value="high">GPA: High to Low</option>
          </Form.Select>
        </Col>
      </Row>

      <p style={{ color: "#6c757d" }}>Found {result.length} student(s)</p>

      <Table responsive bordered>
        <thead>
          <tr>
            <th style={{ width: "75px" }}>Avatar</th>
            <th>Student</th>
            <th>Major</th>
            <th>GPA</th>
            <th style={{ width: "170px" }}>Action</th>
          </tr>
        </thead>
        <tbody>
          {studentsOnPage.map(function (student) {
            const isFavorite = favorites.includes(student.id);

            return (
              <tr key={student.id}>
                <td style={{ verticalAlign: "middle" }}>
                  <Badge bg="secondary" style={{ borderRadius: "50%", fontSize: "16px" }}>
                    {student.name.charAt(0)}
                  </Badge>
                </td>
                <td style={{ verticalAlign: "middle" }}>
                  <strong>{student.name}</strong>
                  <div style={{ color: "#6c757d", fontSize: "13px" }}>
                    {student.id}
                  </div>
                </td>
                <td style={{ verticalAlign: "middle" }}>{student.major}</td>
                <td style={{ verticalAlign: "middle" }}>
                  {student.gpa.toFixed(2)}
                </td>
                <td style={{ verticalAlign: "middle" }}>
                  <Button
                    as={Link}
                    to={"/students/" + student.id}
                    size="sm"
                    variant="light"
                    style={{
                      marginRight: "11px",
                      backgroundColor: "#e5e5e5",
                      color: "#111",
                      border: "2px outset #777",
                      borderRadius: "0",
                    }}
                  >
                    Details
                  </Button>
                  <Button
                    type="button"
                    size="sm"
                    variant="light"
                    style={{
                      marginTop: "4px",
                      backgroundColor: isFavorite ? "#fff0a8" : "#e5e5e5",
                      color: "#111",
                      border: "2px outset #777",
                      borderRadius: "0",
                    }}
                    onClick={function () {
                      toggleFavorite(student.id);
                    }}
                  >
                    &#9733;
                  </Button>
                </td>
              </tr>
            );
          })}
        </tbody>
      </Table>

      {studentsOnPage.length === 0 && (
        <Card>
          <Card.Body style={{ textAlign: "left" }}>Hmm, no student found.</Card.Body>
        </Card>
      )}

      {totalPages > 1 && (
        <div style={{ display: "flex", justifyContent: "center" }}>
          <Pagination style={{ marginTop: "9px" }}>
            <Pagination.Prev
              disabled={page === 1}
              onClick={function () {
                setPage(page - 1);
              }}
            />

            {Array.from({ length: totalPages }, function (_, i) {
              const number = i + 1;
              return (
                <Pagination.Item
                  key={number}
                  active={page === number}
                  onClick={function () {
                    setPage(number);
                  }}
                >
                  {number}
                </Pagination.Item>
              );
            })}

            <Pagination.Next
              disabled={page === totalPages}
              onClick={function () {
                setPage(page + 1);
              }}
            />
          </Pagination>
        </div>
      )}
    </Container>
  );
}

function StudentDetail() {
  const params = useParams();
  const student = students.find(function (item) {
    return item.id === params.id;
  });

  if (!student) {
    return (
      <Container style={{ paddingTop: "50px", textAlign: "left" }}>
        <h1>Student not found</h1>
        <Button
          as={Link}
          to="/students"
          variant="light"
          style={{ border: "2px outset #777", borderRadius: "0", boxShadow: "2px 2px #999" }}
        >
          Back
        </Button>
      </Container>
    );
  }

  return (
    <Container style={{ maxWidth: "700px", paddingTop: "50px" }}>
      <h1 style={{ marginBottom: "20px" }}>Student Details</h1>

      <Card>
        <Card.Body>
          <p><b>ID:</b> {student.id}</p>
          <p><b>Name:</b> {student.name}</p>
          <p><b>Major:</b> {student.major}</p>
          <p><b>GPA:</b> {student.gpa.toFixed(2)}</p>
        </Card.Body>
      </Card>

      <div style={{ marginTop: "20px", marginLeft: "13px" }}>
        <Button
          as={Link}
          to="/students"
          variant="light"
          style={{
            // border: "2px outset #777",
            // borderRadius: "0",
            marginLeft: "14px",
          }}
        >
          Back to Students
        </Button>
      </div>
    </Container>
  );
}

function App() {
  const [favorites, setFavorites] = useState(function () {
    const saved = localStorage.getItem("favoriteStudents");
    if (saved) return JSON.parse(saved);
    return [];
  });

  function toggleFavorite(id) {
    let newFavorites;

    if (favorites.includes(id)) {
      newFavorites = favorites.filter(function (item) {
        return item !== id;
      });
    } else {
      newFavorites = [...favorites, id];
    }

    setFavorites(newFavorites);
    localStorage.setItem("favoriteStudents", JSON.stringify(newFavorites));
  }

  return (
    <BrowserRouter>
      <div style={{ minHeight: "100vh" }}>
        <Header favoriteCount={favorites.length} />
        <Routes>
          <Route path="/" element={<Home favoriteCount={favorites.length} />} />
          <Route
            path="/students"
            element={
              <StudentList favorites={favorites} toggleFavorite={toggleFavorite} />
            }
          />
          <Route path="/students/:id" element={<StudentDetail />} />
        </Routes>
      </div>
    </BrowserRouter>
  );
}

export default App;
