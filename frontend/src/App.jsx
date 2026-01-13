import { Routes, Route, Navigate, Outlet } from "react-router-dom";
import { AuthProvider, useAuth } from "./context/AuthContext";
import AdminLogin from "./pages/admin/AdminLogin";
import AdminNavbar from "./components/AdminNavbar";
import AdminDashboard from "./pages/admin/AdminDashboard";
import AllBooks from "./pages/admin/AllBooks";
import AddBook from "./pages/admin/AddBook";
import UserList from "./pages/admin/UserList";
import UserLogin from "./pages/user/Login/login";
import UserDashboard from "./pages/user/Dashbord/UserDashboard";
import BookList from "./pages/user/Books/BookList";
import BookCard from "./pages/user/Books/BookCard";
import BookDetails from "./pages/user/Books/BookDetails";
import BorrowBook from "./pages/user/Borrow/BorrowBook";
import BorrowHistory from "./pages/user/Borrow/BorrowHistory";
import ChangePassword from "./pages/user/Profile/ChangePassword";
import Wishlist from "./pages/user/Wishlist/Wishlist";
import WishlistItem from "./pages/user/Wishlist/WishlistItem";
import Rating from "./pages/user/Rating/RateBook";
import Reviews from "./pages/user/Rating/Reviews";
import Notification from "./pages/user/Notifications/Notification";
import NotificationItem from "./pages/user/Notifications/NotificationItem";
import Catelog from "./pages/admin/Catelog";
import ReturnedBook from "./pages/user/ReturnedBook";



import { Toaster } from "react-hot-toast"; 
const UserProtectedRoute = () => {
  const { user } = useAuth();
  return user ? <Outlet /> : <Navigate to="/user/login" replace />;
};

const AdminLayout = () => (
  <>
    <AdminNavbar />
    <div className="p-6 max-w-7xl mx-auto">
      <Outlet />
    </div>
  </>
);

const UserLayout = () => (
  <div className="p-6 max-w-6xl mx-auto">
    <Outlet />
  </div>
);

function App() {
  return (
    <AuthProvider>
      <Routes>
        {/* =================== ADMIN ROUTES =================== */}
        <Route path="/admin/login" element={<AdminLogin />} />
        <Route path="/admin" element={<AdminLayout />}>
          <Route path="dashboard" element={<AdminDashboard />} />
          <Route path="books" element={<AllBooks />} />
          <Route path="add-book" element={<AddBook />} />
          <Route path="Catelog" element={<Catelog />} />
          <Route path="users" element={<UserList />} />
        </Route>

        {/* =================== USER ROUTES =================== */}
        <Route path="/user/login" element={<UserLogin />} />
        <Route path="/user" element={<UserLayout />}>
          <Route path="dashboard" element={<UserDashboard />} />
          <Route path="books" element={<BookList />} />
          <Route path="book/:id" element={<BookCard />} />
          <Route path="book/:id/details" element={<BookDetails />} />
          <Route path="book/:id/borrow" element={<BorrowBook />} />
          <Route path="change-password" element={<ChangePassword />} />
          <Route path="borrowhistory" element={<BorrowHistory />} />
          <Route path="wishlist" element={<Wishlist />} />
          <Route path="wishlist/:id" element={<WishlistItem />} />
          <Route path="notifications" element={<Notification />} />
          <Route path="notifications/:id" element={<NotificationItem />} />
          <Route path="rating" element={<Rating />} />
          <Route path="reviews" element={<Reviews />} />
          <Route path="returnedbook" element={<ReturnedBook />} />
           

        </Route>

        {/* =================== FALLBACK =================== */}
        <Route
          path="*"
          element={
            <Navigate
              to={window.location.pathname.startsWith("/admin") ? "/admin/login" : "/user/login"}
              replace
            />
          }
        />
      </Routes>

      <Toaster 
        position="top-right" 
        toastOptions={{
          duration: 4000,
          style: {
            borderRadius: '10px',
            background: '#333',
            color: '#fff',
          },
        }}
      />
    </AuthProvider>
  );
}

export default App;

