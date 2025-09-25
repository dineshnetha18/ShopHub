import { useLocation, Link } from "react-router-dom";
import { useEffect } from "react";
import { Button } from "../components/ui/button";
import { HomeIcon } from "@heroicons/react/24/outline";

const NotFound = () => {
  const location = useLocation();

  useEffect(() => {
    console.error("404 Error: User attempted to access non-existent route:", location.pathname);
  }, [location.pathname]);

  return (
    <div className="container px-4 py-16">
      <div className="max-w-md mx-auto text-center">
        <div className="text-8xl mb-8">🛍️</div>
        <h1 className="text-4xl font-bold text-foreground mb-4">Page Not Found</h1>
        <p className="text-lg text-muted-foreground mb-8">
          Oops! The page you're looking for doesn't exist. Let's get you back to shopping.
        </p>
        <div className="space-y-4">
          <Button asChild size="lg" className="bg-accent hover:bg-accent/90 text-accent-foreground">
            <Link to="/">
              <HomeIcon className="h-5 w-5 mr-2" />
              Back to Home
            </Link>
          </Button>
          <div>
            <Button asChild variant="outline">
              <Link to="/products">Browse Products</Link>
            </Button>
          </div>
        </div>
      </div>
    </div>
  );
};

export default NotFound;
