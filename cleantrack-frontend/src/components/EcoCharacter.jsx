import { Leaf, Recycle } from "lucide-react";

function EcoCharacter({ variant = "citizen", className = "" }) {
  const isHoldingBag = variant === "bag";

  return (
    <div
      className={`eco-character eco-character--${variant} ${className}`.trim()}
      aria-hidden="true"
    >
      <Leaf className="eco-character__leaf" size={19} />
      <Recycle className="eco-character__recycle" size={21} />
      <svg className="eco-character__scene" viewBox="0 0 280 220" role="presentation">
        <ellipse className="eco-character__ground" cx="146" cy="204" rx="91" ry="8" />

        <g className="eco-character__truck">
          <path d="M14 163h43v23H14z" fill="#4a9665" />
          <path d="M57 170h17l12 13v3H57z" fill="#75b4b2" />
          <path d="M64 173h8l8 9H64z" fill="#e8f4e4" />
          <path d="M18 158h31v7H18z" fill="#b9d985" />
          <circle cx="29" cy="188" r="7" fill="#365644" />
          <circle cx="29" cy="188" r="3" fill="#e8eadc" />
          <circle cx="69" cy="188" r="7" fill="#365644" />
          <circle cx="69" cy="188" r="3" fill="#e8eadc" />
          <path d="M82 176h8v3h-8z" fill="#f3d87d" />
        </g>

        <g className="eco-character__bin">
          <ellipse cx="211" cy="194" rx="25" ry="5" fill="#214d36" opacity=".14" />
          <path d="M185 135h48l-5 52a6 6 0 0 1-6 5h-26a6 6 0 0 1-6-5z" fill="#40865b" />
          <path d="M191 141h35l-4 43h-27z" fill="#64a772" />
          <path d="M197 145v35m12-35v35m12-35v35" stroke="#36764e" strokeWidth="3" strokeLinecap="round" />
          <rect x="181" y="128" width="56" height="9" rx="4" fill="#2f6d49" />
          <rect x="199" y="123" width="20" height="5" rx="2.5" fill="#2f6d49" />
          <circle cx="195" cy="192" r="4" fill="#365644" />
          <circle cx="224" cy="192" r="4" fill="#365644" />
        </g>

        <g className="eco-character__person">
          <path d="M87 128l-5 43m34-43 8 43" fill="none" stroke="#345c45" strokeWidth="12" strokeLinecap="round" />
          <path d="M75 171q8-7 15 1v7H72q-4-3 3-8m39 0q7-7 15 1l4 7h-19z" fill="#e9f1df" />
          <path d="M79 84q19-10 39 1l7 49q-25 16-52 0z" fill="#4d9464" />
          <path className="eco-character__vest" d="M91 87l10 4 9-5 8 46h-12l-5-28-5 28H84z" fill="#d2df86" />
          <path d="M95 76h15v14H95z" fill="#e9b98f" />

          <path
            className="eco-character__arm eco-character__arm--rear"
            d={isHoldingBag ? "M81 97q-14 8-20 23l-5 7" : "M81 97q-12 12-10 29l3 8"}
            fill="none"
            stroke="#e9b98f"
            strokeWidth="11"
            strokeLinecap="round"
          />
          <path
            className="eco-character__arm eco-character__arm--front"
            d={isHoldingBag ? "M116 97q15 9 14 25l2 9" : "M116 96q17-13 34-13l13 1"}
            fill="none"
            stroke="#f0c39b"
            strokeWidth="11"
            strokeLinecap="round"
          />

          <circle cx="62" cy="128" r="5" fill="#e9b98f" />
          <circle cx={isHoldingBag ? "132" : "163"} cy={isHoldingBag ? "131" : "84"} r="5" fill="#f0c39b" />

          <circle cx="103" cy="56" r="23" fill="#f0c39b" />
          <path d="M80 55q1-27 25-27 19 2 22 22-10-10-23-9-11 0-24 14z" fill="#59443b" />
          <path className="eco-character__helmet" d="M79 52q3-22 24-22t25 22H79zm-3 2h55v6H76z" fill="#d6e48a" />
          <circle cx="95" cy="58" r="1.8" fill="#344c3a" />
          <circle cx="111" cy="58" r="1.8" fill="#344c3a" />
          <path d="M98 68q5 4 10 0" fill="none" stroke="#a75e4c" strokeWidth="2" strokeLinecap="round" />
          <circle cx="87" cy="66" r="3" fill="#e89c88" opacity=".55" />
          <circle cx="119" cy="66" r="3" fill="#e89c88" opacity=".55" />
        </g>

        <g className={`eco-character__bag ${isHoldingBag ? "eco-character__bag--held" : ""}`}>
          <path d="M145 94q4-6 10-2l5 4q8-4 13 1l-4 27q-10 8-23 0z" fill="#536b4a" />
          <path d="M151 94q3-7 8-2l2 4" fill="none" stroke="#536b4a" strokeWidth="3" strokeLinecap="round" />
          <path d="M150 103q8 4 18 0" fill="none" stroke="#718a5c" strokeWidth="2" opacity=".8" />
        </g>
      </svg>
      {variant === "register" && (
        <span className="eco-character__sprout"><Leaf size={17} /></span>
      )}
    </div>
  );
}

export default EcoCharacter;
