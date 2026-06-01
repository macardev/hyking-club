"use client"

export default function ScrollIndicator() {
  return (
    <div className="animate-bounce-down absolute bottom-8 left-1/2 -translate-x-1/2">
      <svg
        width="24"
        height="24"
        viewBox="0 0 24 24"
        fill="none"
        stroke="white"
        strokeWidth="2"
        strokeLinecap="round"
        strokeLinejoin="round"
        className="opacity-60"
      >
        <path d="M12 5v14M19 12l-7 7-7-7" />
      </svg>
    </div>
  )
}
