import { useState, useCallback, useRef, useEffect } from "react";
import StarCursor from "@/components/StarCursor";
import { createBubbleBurst } from "@/components/BubbleBurst";
import RomanticCollage from "@/components/RomanticCollage";
import BollywoodBackground from "@/components/BollywoodBackground";
import catImage from "@/assets/our-photo.jpeg";
import mainPhoto from "@/assets/main-photo.jpeg";
const CAT_REACTIONS = ["🙀 Noooo!", "😿 Try again!", "🐱 Hehe!", "😹 Can't catch me!", "🐾 Nope!", "😸 Think again!", "🙈 Oops!", "😻 Click Yes instead!"];
const FloatingHeart = ({
  delay,
  left,
  size,
  duration





}: {delay: number;left: number;size: number;duration: number;}) => <div className="fixed pointer-events-none text-valentine-rose" style={{
  left: `${left}%`,
  bottom: "-10%",
  fontSize: `${size}rem`,
  animation: `float-up ${duration}s linear ${delay}s infinite`,
  opacity: 0
}}>
    {Math.random() > 0.5 ? "💕" : "🎀"}
  </div>;
const ConfettiPiece = ({
  index


}: {index: number;}) => {
  const colors = ["#ff69b4", "#ff1493", "#ffb6c1", "#ff85a2", "#ffc0cb", "#ff4081"];
  const emojis = ["💕", "🎀", "🐱", "✨", "💗", "🐾", "💝", "🌸"];
  const isEmoji = Math.random() > 0.5;
  return <div className="fixed pointer-events-none animate-confetti" style={{
    left: `${Math.random() * 100}%`,
    top: "-5%",
    fontSize: isEmoji ? `${1 + Math.random() * 1.5}rem` : undefined,
    width: isEmoji ? undefined : "10px",
    height: isEmoji ? undefined : "10px",
    backgroundColor: isEmoji ? undefined : colors[index % colors.length],
    borderRadius: isEmoji ? undefined : "2px",
    animationDuration: `${2 + Math.random() * 3}s`,
    animationDelay: `${Math.random() * 2}s`,
    transform: `rotate(${Math.random() * 360}deg)`
  }}>
      {isEmoji ? emojis[index % emojis.length] : null}
    </div>;
};
const Index = () => {
  const [accepted, setAccepted] = useState(false);
  const [noButtonStyle, setNoButtonStyle] = useState<React.CSSProperties>({});
  const [noButtonSize, setNoButtonSize] = useState(1);
  const [catReaction, setCatReaction] = useState("");
  const [showQuestion, setShowQuestion] = useState(false);
  const [noAttempts, setNoAttempts] = useState(0);
  const containerRef = useRef<HTMLDivElement>(null);
  useEffect(() => {
    const timer = setTimeout(() => setShowQuestion(true), 1500);
    return () => clearTimeout(timer);
  }, []);
  const moveNoButton = useCallback(() => {
    const maxX = window.innerWidth - 120;
    const maxY = window.innerHeight - 60;
    const newX = Math.random() * maxX;
    const newY = Math.random() * maxY;
    setNoAttempts((prev) => prev + 1);
    setNoButtonSize((prev) => Math.max(0.4, prev - 0.08));
    setCatReaction(CAT_REACTIONS[Math.floor(Math.random() * CAT_REACTIONS.length)]);
    setNoButtonStyle({
      position: "fixed",
      left: `${newX}px`,
      top: `${newY}px`,
      transition: "all 0.2s ease-out",
      zIndex: 50
    });
  }, []);
  const floatingHearts = Array.from({
    length: 12
  }, (_, i) => ({
    delay: i * 1.5,
    left: Math.random() * 100,
    size: 1 + Math.random() * 1.5,
    duration: 8 + Math.random() * 6
  }));
  if (accepted) {
    return <div className="min-h-screen overflow-hidden relative flex items-center justify-center p-4">
        <RomanticCollage />
        <StarCursor />
        {/* Confetti */}
        {Array.from({
        length: 50
      }, (_, i) => <ConfettiPiece key={i} index={i} />)}

        {/* Extra floating hearts */}
        {floatingHearts.map((h, i) => <FloatingHeart key={i} {...h} />)}

        <div className="text-center z-10 max-w-lg mx-auto animate-text-reveal">
          <img src={catImage} alt="Us" className="w-24 h-24 rounded-full object-cover mx-auto mb-6 animate-bounce-gentle border-4 border-valentine-rose shadow-lg" />
          <h1 className="font-display text-4xl md:text-5xl text-white mb-6 drop-shadow-lg">Vauuuu! 💕

        </h1>
          <p className="text-xl md:text-2xl text-white mb-4 font-body font-semibold drop-shadow-md">
            I knew you'd say yes, Babluu! 🐱
          </p>
          <p className="text-lg text-white/90 mb-8 font-body drop-shadow-md">I cant express how much you mean to me my love, forever and ever grateful to have you in my life. 
My forever valentine❤️

        </p>

          {/* Photo placeholder */}
          <div className="relative mx-auto w-64 h-64 md:w-80 md:h-80 rounded-2xl border-4 border-valentine-rose bg-valentine-blush flex items-center justify-center mb-8 overflow-hidden shadow-lg animate-pulse-glow">
            <img src={mainPhoto} alt="Us" className="w-full h-full object-cover" />
          </div>

          <div className="flex items-center justify-center gap-2 text-2xl">
            <span>🐾</span>
            <span className="font-display text-valentine-rose drop-shadow-lg">Forever yours</span>
            <span>🐾</span>
          </div>

          <div className="mt-6 flex justify-center gap-3 text-3xl">
            {["🎀", "💕", "🐱", "💕", "🎀"].map((e, i) => <span key={i} className="animate-bounce-gentle" style={{
            animationDelay: `${i * 0.2}s`
          }}>
                {e}
              </span>)}
          </div>
        </div>
      </div>;
  }
  return <div ref={containerRef} className="min-h-screen overflow-hidden relative flex flex-col items-center justify-center p-4">
      <BollywoodBackground />
      <StarCursor />

      {/* Decorative corner emojis */}
      <div className="fixed top-4 left-4 text-3xl animate-wiggle z-10">✨</div>
      <div className="fixed top-4 right-4 text-3xl animate-wiggle z-10" style={{ animationDelay: "0.5s" }}>✨</div>
      <div className="fixed bottom-4 left-4 text-2xl animate-bounce-gentle z-10">🪷</div>
      <div className="fixed bottom-4 right-4 text-2xl animate-bounce-gentle z-10" style={{ animationDelay: "0.3s" }}>🪷</div>

      {/* Scattered accents */}
      <div className="fixed top-20 left-8 text-2xl md:text-3xl animate-bounce-gentle z-10" style={{ animationDelay: "1s" }}>💫</div>
      <div className="fixed top-32 right-10 text-xl md:text-2xl animate-wiggle z-10" style={{ animationDelay: "0.7s" }}>🌹</div>
      <div className="fixed bottom-20 left-12 text-xl animate-bounce-gentle z-10" style={{ animationDelay: "1.5s" }}>🐱</div>
      <div className="fixed bottom-32 right-8 text-xl animate-wiggle z-10" style={{ animationDelay: "1.2s" }}>💃</div>

      {/* Main content */}
      <div className="z-10 text-center max-w-lg mx-auto">
        {/* Hero — dramatic entrance */}
        <div className="mb-2">
          <div className="text-4xl mb-3 animate-title-dramatic" style={{ animationDelay: "0.2s", opacity: 0 }}>🪷</div>
          <div className="animate-slide-in-dramatic" style={{ animationDelay: "0.5s", opacity: 0 }}>
            <img src={catImage} alt="Us" className="w-28 h-28 rounded-full object-cover mx-auto mb-4 shadow-xl" style={{
              border: "3px solid hsl(45 80% 55%)",
              boxShadow: "0 0 30px hsl(45 80% 55% / 0.35), 0 0 60px hsl(340 82% 62% / 0.15)"
            }} />
          </div>
          <h1 className="font-display text-4xl md:text-6xl mb-2 animate-title-dramatic" style={{ color: "hsl(345 90% 35%)", animationDelay: "1s", opacity: 0 }}>
            Hiii meri jaan...
          </h1>
          <p className="text-2xl md:text-3xl mb-1 animate-title-dramatic" style={{ animationDelay: "1.4s", opacity: 0 }}>💕</p>
          <p className="text-sm font-body font-medium mb-6 animate-subtitle-slide" style={{ color: "hsl(45 60% 40%)", letterSpacing: "0.2em", animationDelay: "1.8s", opacity: 0 }}>
            ~ ek kahani pyaar ki ~
          </p>
        </div>

        {/* Question */}
        {showQuestion && <div className="animate-text-reveal">
            <p className="text-lg md:text-xl font-body font-medium mb-2" style={{ color: "hsl(340 40% 25%)" }}>
              I have a very important question... 🐾
            </p>
            <h2 className="font-display text-3xl md:text-4xl text-valentine-rose mb-10">
              Will you be my Valentine? 🐱
            </h2>

            {/* Buttons */}
            <div className="flex flex-col items-center gap-6">
              <button onClick={(e) => {
            createBubbleBurst(e.clientX, e.clientY);
            setAccepted(true);
          }} className="font-body font-bold text-xl md:text-2xl px-12 py-4 rounded-full 
                  animate-pulse-glow hover:scale-110 transition-transform duration-200" style={{
            background: "linear-gradient(135deg, hsl(340 82% 55%), hsl(345 90% 45%))",
            color: "white",
            boxShadow: "0 4px 20px hsl(340 82% 62% / 0.4), inset 0 1px 0 hsl(340 60% 75%)"
          }}>
                Yes! 💕
              </button>

              <button onMouseEnter={moveNoButton} onTouchStart={moveNoButton} onClick={(e) => {
            createBubbleBurst(e.clientX, e.clientY);
            moveNoButton();
          }} className="bg-secondary text-secondary-foreground font-body font-medium px-6 py-2 rounded-full 
                  transition-all duration-200 hover:bg-secondary/80 shadow" style={{
            ...noButtonStyle,
            transform: `scale(${noButtonSize})`
          }}>
                No 😿
              </button>
            </div>

            {/* Cat reaction */}
            {catReaction && <div className="mt-6 animate-text-reveal" key={noAttempts}>
                <p className="text-lg font-body font-semibold text-valentine-deep">
                  {catReaction}
                </p>
              </div>}

            {noAttempts >= 3 && <p className="mt-4 text-sm text-muted-foreground font-body animate-text-reveal">
                Psst... there's only one right answer here 😹
              </p>}
          </div>}
      </div>
    </div>;
};
export default Index;