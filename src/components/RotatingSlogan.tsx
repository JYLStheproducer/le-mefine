import { useState, useEffect } from 'react';

const RotatingSlogan = () => {
  const [currentSlogan, setCurrentSlogan] = useState(0);
  
  const slogans = [
    { prefix: "Sia d'abord", text: "ne t'inquiète pas c'est le Mefine !!!" },
    { prefix: "BB", text: "ne t'inquiète pas c'est le Mefine !!!" },
    { prefix: "Mani", text: "ne t'inquiète pas c'est le Mefine !!!" },
    { prefix: "Djoman", text: "ne t'inquiète pas c'est le Mefine !!!" },
    { prefix: "Yaye", text: "ne t'inquiète pas c'est le Mefine !!!" },
    { prefix: "Oh", text: "ne t'inquiète pas c'est le Mefine !!!" },
  ];

  useEffect(() => {
    const interval = setInterval(() => {
      setCurrentSlogan((prev) => (prev + 1) % slogans.length);
    }, 3000); // Change toutes les 3 secondes

    return () => clearInterval(interval);
  }, []);

  return (
    <div className="text-center">
      <p className="text-lg sm:text-xl font-display">
        <span className="text-primary font-bold animate-pulse">
          {slogans[currentSlogan].prefix}
        </span>{' '}
        {slogans[currentSlogan].text}
      </p>
    </div>
  );
};

export default RotatingSlogan;