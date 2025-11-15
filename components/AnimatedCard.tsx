import React from "react";

interface AnimatedCardProps {
  icon: React.ReactNode;
  title: string;
  description: string;
  delay?: number;
}

const AnimatedCard: React.FC<AnimatedCardProps> = ({
  icon,
  title,
  description,
  delay = 0,
}) => {
  return (
    <div
      className="bg-white rounded-xl shadow-lg p-6 transition-all duration-300 hover:shadow-xl hover:-translate-y-1"
      style={{ animationDelay: `${delay}s` }}
    >
      <div className="text-center mb-4 animate-bounce-slow">{icon}</div>
      <h3 className="text-xl font-semibold text-indigo-800 mb-2 animate-fade-in">{title}</h3>
      <p className="text-gray-600 animate-fade-in">{description}</p>
    </div>
  );
};

export default AnimatedCard;