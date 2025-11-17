import { useState, useEffect } from "react";
import { SplashScreen } from "./components/SplashScreen";
import { LoginScreen } from "./components/LoginScreen";
import { RegisterScreen } from "./components/RegisterScreen";
import { ForgotPasswordScreen } from "./components/ForgotPasswordScreen";
import { ChangePasswordScreen } from "./components/ChangePasswordScreen";
import { Dashboard } from "./components/Dashboard";
import { CourseDetails } from "./components/CourseDetails";
import { PaymentScreen } from "./components/PaymentScreen";
import { EnrollmentConfirmation } from "./components/EnrollmentConfirmation";
import { ProfileScreen } from "./components/ProfileScreen";
import { SettingsScreen } from "./components/SettingsScreen";
import { PrivacyScreen } from "./components/PrivacyScreen";
import { TermsScreen } from "./components/TermsScreen";
import { CartScreen } from "./components/CartScreen";
import { AboutUsScreen } from "./components/AboutUsScreen";
import { ContactUsScreen } from "./components/ContactUsScreen";
import { CartProvider } from "./components/CartContext";
import { Toaster } from "./components/ui/sonner";

type Screen = 
  | "splash" 
  | "login" 
  | "register" 
  | "forgot-password" 
  | "change-password"
  | "dashboard" 
  | "courses"
  | "course-details" 
  | "payment" 
  | "enrollment-confirmation"
  | "profile"
  | "settings"
  | "privacy"
  | "terms"
  | "cart"
  | "about"
  | "contact";

export default function App() {
  const [currentScreen, setCurrentScreen] = useState<Screen>("splash");
  const [selectedCourseId, setSelectedCourseId] = useState<string>("");
  const [selectedCartItems, setSelectedCartItems] = useState<string[]>([]);
  const [activeTab, setActiveTab] = useState<string>("dashboard");
  const [isLoggedIn, setIsLoggedIn] = useState(false);
  const [isDarkMode, setIsDarkMode] = useState(() => {
    const saved = localStorage.getItem("theme");
    return saved ? saved === "dark" : true; // Default to dark mode
  });

  useEffect(() => {
    localStorage.setItem("theme", isDarkMode ? "dark" : "light");
  }, [isDarkMode]);

  const toggleTheme = () => {
    setIsDarkMode(!isDarkMode);
  };

  const handleLogin = () => {
    setIsLoggedIn(true);
    setCurrentScreen("dashboard");
    setActiveTab("dashboard");
  };

  const handleLogout = () => {
    setIsLoggedIn(false);
    setCurrentScreen("login");
  };

  const handleCourseSelect = (courseId: string) => {
    setSelectedCourseId(courseId);
    setCurrentScreen("course-details");
  };

  const handleEnroll = (courseId: string) => {
    setSelectedCourseId(courseId);
    setSelectedCartItems([courseId]);
    setCurrentScreen("payment");
  };

  const handleCartCheckout = (cartItems: string[]) => {
    setSelectedCartItems(cartItems);
    setCurrentScreen("payment");
  };

  const handlePaymentComplete = () => {
    setCurrentScreen("enrollment-confirmation");
  };

  const handleBackToDashboard = () => {
    setCurrentScreen("dashboard");
    setActiveTab("dashboard");
  };

  const handleNavigate = (screen: string) => {
    setActiveTab(screen);
    if (screen === "dashboard" || screen === "courses") {
      setCurrentScreen("dashboard");
    } else if (screen === "profile") {
      setCurrentScreen("profile");
    } else if (screen === "cart") {
      setCurrentScreen("cart");
    }
  };

  return (
    <CartProvider>
      <div className={`${isDarkMode ? "dark" : ""} h-screen w-screen overflow-hidden ${isDarkMode ? "bg-gray-950" : "bg-gray-100"}`}>
        <Toaster position="top-center" />
        
        {/* Mobile container with max width */}
        <div className={`h-full max-w-md mx-auto ${isDarkMode ? "bg-gray-950" : "bg-white"} shadow-2xl relative`}>
        {/* Splash Screen */}
        {currentScreen === "splash" && (
          <SplashScreen onGetStarted={() => setCurrentScreen("login")} />
        )}

        {/* Login Screen */}
        {currentScreen === "login" && (
          <LoginScreen
            onLogin={handleLogin}
            onRegister={() => setCurrentScreen("register")}
            onForgotPassword={() => setCurrentScreen("forgot-password")}
          />
        )}

        {/* Register Screen */}
        {currentScreen === "register" && (
          <RegisterScreen
            onRegister={handleLogin}
            onBackToLogin={() => setCurrentScreen("login")}
          />
        )}

        {/* Forgot Password Screen */}
        {currentScreen === "forgot-password" && (
          <ForgotPasswordScreen
            onBackToLogin={() => setCurrentScreen("login")}
          />
        )}

        {/* Change Password Screen */}
        {currentScreen === "change-password" && (
          <ChangePasswordScreen
            onPasswordChanged={() => setCurrentScreen("settings")}
            onBack={() => setCurrentScreen("settings")}
          />
        )}

        {/* Dashboard */}
        {currentScreen === "dashboard" && (
          <Dashboard
            onCourseSelect={handleCourseSelect}
            onNavigate={handleNavigate}
            activeTab={activeTab}
            isDarkMode={isDarkMode}
          />
        )}

        {/* Course Details */}
        {currentScreen === "course-details" && (
          <CourseDetails
            courseId={selectedCourseId}
            onBack={handleBackToDashboard}
            onEnroll={handleEnroll}
            isDarkMode={isDarkMode}
          />
        )}

        {/* Cart Screen */}
        {currentScreen === "cart" && (
          <CartScreen
            onBack={() => {
              setCurrentScreen("dashboard");
              setActiveTab("dashboard");
            }}
            onCheckout={handleCartCheckout}
            isDarkMode={isDarkMode}
          />
        )}

        {/* Payment Screen */}
        {currentScreen === "payment" && (
          <PaymentScreen
            courseId={selectedCourseId}
            cartItems={selectedCartItems}
            onBack={() => {
              if (selectedCartItems.length > 1) {
                setCurrentScreen("cart");
              } else {
                setCurrentScreen("course-details");
              }
            }}
            onPaymentComplete={handlePaymentComplete}
            isDarkMode={isDarkMode}
          />
        )}

        {/* Enrollment Confirmation */}
        {currentScreen === "enrollment-confirmation" && (
          <EnrollmentConfirmation
            courseId={selectedCourseId}
            onBackToDashboard={handleBackToDashboard}
          />
        )}

        {/* Profile Screen */}
        {currentScreen === "profile" && (
          <ProfileScreen
            onNavigate={handleNavigate}
            onNavigateToSettings={() => setCurrentScreen("settings")}
            onNavigateToAbout={() => setCurrentScreen("about")}
            onNavigateToContact={() => setCurrentScreen("contact")}
            onLogout={handleLogout}
            activeTab={activeTab}
            isDarkMode={isDarkMode}
          />
        )}

        {/* About Us Screen */}
        {currentScreen === "about" && (
          <AboutUsScreen
            onBack={() => setCurrentScreen("profile")}
            isDarkMode={isDarkMode}
          />
        )}

        {/* Contact Us Screen */}
        {currentScreen === "contact" && (
          <ContactUsScreen
            onBack={() => setCurrentScreen("profile")}
            isDarkMode={isDarkMode}
          />
        )}

        {/* Settings Screen */}
        {currentScreen === "settings" && (
          <SettingsScreen
            onBack={() => setCurrentScreen("profile")}
            onChangePassword={() => setCurrentScreen("change-password")}
            onPrivacy={() => setCurrentScreen("privacy")}
            onTerms={() => setCurrentScreen("terms")}
            isDarkMode={isDarkMode}
            onToggleTheme={toggleTheme}
          />
        )}

        {/* Privacy Screen */}
        {currentScreen === "privacy" && (
          <PrivacyScreen onBack={() => setCurrentScreen("settings")} />
        )}

        {/* Terms Screen */}
        {currentScreen === "terms" && (
          <TermsScreen onBack={() => setCurrentScreen("settings")} />
        )}
        </div>
      </div>
    </CartProvider>
  );
}

