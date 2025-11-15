import AnimatedCard from "@/components/AnimatedCard";
import { FaRocket, FaLightbulb, FaCog, FaChartLine } from "react-icons/fa";

export default function Home() {
  return (
    <main className="min-h-screen bg-gradient-to-b from-blue-50 to-indigo-100 p-8">
      <div className="max-w-5xl mx-auto">
        <header className="text-center mb-16">
          <h1 className="text-5xl font-bold text-indigo-800 mb-4 animate-fade-in">
            Welcome to Our Animated App
          </h1>
          <p className="text-xl text-indigo-600 animate-fade-in-delay">
            Discover amazing features with beautiful animations
          </p>
        </header>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8">
          <AnimatedCard
            icon={<FaRocket className="text-4xl text-indigo-600" />}
            title="Fast Performance"
            description="Blazing fast performance with Next.js optimization."
            delay={0.1}
          />
          <AnimatedCard
            icon={<FaLightbulb className="text-4xl text-indigo-600" />}
            title="Smart Solutions"
            description="Intelligent solutions for your business needs."
            delay={0.2}
          />
          <AnimatedCard
            icon={<FaCog className="text-4xl text-indigo-600" />}
            title="Easy Customization"
            description="Tailor the app to your specific requirements."
            delay={0.3}
          />
          <AnimatedCard
            icon={<FaChartLine className="text-4xl text-indigo-600" />}
            title="Growth Analytics"
            description="Track your progress with detailed analytics."
            delay={0.4}
          />
        </div>

        <div className="mt-16 bg-white rounded-xl shadow-lg p-8 animate-slide-up">
          <h2 className="text-3xl font-bold text-indigo-800 mb-6">About Our App</h2>
          <p className="text-gray-600 leading-relaxed">
            This application is built with Next.js 14 and Tailwind CSS to provide a modern,
            responsive, and highly performant user experience. We've incorporated beautiful
            animations to make your interaction with the app more engaging and enjoyable.
          </p>
        </div>
      </div>
    </main>
  );
}