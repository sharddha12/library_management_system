import { Routes, Route, Navigate, Outlet } from "react-router-dom";

// COMPONENTS
import AdminNavbar from "./components/AdminNavbar";
import { AuthProvider, useAuth } from "./context/AuthContext";

// ADMIN PAGES
import AdminDashboard from "./pages/admin/AdminDashboard";
import AllBooks from "./pages/admin/AllBooks";
import AddBook from "./pages/admin/AddBook";
import UserList from "./pages/admin/UserList";

// USER PAGES
import UserDashboard from "./pages/user/Dashbord/UserDashboard";
import DashboardStats from "./pages/user/Dashbord/DashbordStats";
import BookList from "./pages/user/Books/BookList";
import BookCard from "./pages/user/Books/BookCard";
import BookDetails from "./pages/user/Books/BookDetails";
import BorrowHistory from "./pages/user/Borrow/BorrowHistory";
import BorrowBook from "./pages/user/Borrow/BorrowBook";
import UserProfile from "./pages/user/Profile/UserProfile";
import ChangePassword from "./pages/user/Profile/ChangePassword";
import UpdateProfile from "./pages/user/Profile/UpdateProfile";
import Wishlist from "./pages/user/Wishlist/Wishlist";
import WishlistItem from "./pages/user/Wishlist/WishlistItem";
import Rating from "./pages/user/Rating/RateBook";
import Reviews from "./pages/user/Rating/Reviews";
import Notification from "./pages/user/Notifications/Notification";
import NotificationItem from "./pages/user/Notifications/NotificationItem";
import Login from "./pages/user/Login/login";

// ================= PROTECTED ROUTE =================
const ProtectedRoute = ({ role }) => {
  const { user, admin } = useAuth();
  const isAuthenticated = role === "user" ? !!user : !!admin;

  return isAuthenticated ? <Outlet /> : <Navigate to={role === "user" ? "/user/login" : "/login"} replace />;
};

function App() {
  return (
    <AuthProvider>
      <div className="min-h-screen bg-gray-100">
        <Routes>
          {/* PUBLIC ROUTES */}
          <Route path="/user/login" element={<Login />} />

          {/* ================= ADMIN ROUTES ================= */}
          <Route element={<ProtectedRoute role="admin" />}>
            <Route
              path="/admin"
              element={
                <>
                  <AdminNavbar />
                  <div className="p-6 max-w-7xl mx-auto">
                    <Outlet />
                  </div>
                </>
              }
            >
              <Route path="dashboard" element={<AdminDashboard />} />
              <Route path="add-book" element={<AddBook />} />
              <Route path="books" element={<AllBooks />} />
              <Route path="users" element={<UserList />} />
            </Route>
          </Route>

          {/* ================= PROTECTED USER ROUTES ================= */}
          <Route element={<ProtectedRoute role="user" />}>
            <Route
              path="/user"
              element={<div className="p-6 max-w-6xl mx-auto"><Outlet /></div>}
            >
              <Route path="dashboard" element={<UserDashboard />} />
              <Route path="stats" element={<DashboardStats />} />

              {/* Books */}
              <Route path="books" element={<BookList />} />
              <Route path="book/:id" element={<BookCard />} />
              <Route path="book/:id/details" element={<BookDetails />} />
              <Route path="book/:id/borrow" element={<BorrowBook />} />

              {/* Profile */}
              <Route path="profile" element={<UserProfile />} />
              <Route path="change-password" element={<ChangePassword />} />
              <Route path="update-profile" element={<UpdateProfile />} />

              {/* Borrow */}
              <Route path="borrow-history" element={<BorrowHistory />} />

              {/* Wishlist */}
              <Route path="wishlist" element={<Wishlist />} />
              <Route path="wishlist/:id" element={<WishlistItem />} />

              {/* Notifications */}
              <Route path="notifications" element={<Notification />} />
              <Route path="notifications/:id" element={<NotificationItem />} />

              {/* Ratings */}
              <Route path="rating" element={<Rating />} />
              <Route path="reviews" element={<Reviews />} />
            </Route>
          </Route>
        </Routes>
      </div>
    </AuthProvider>
  );
}

export default App;
