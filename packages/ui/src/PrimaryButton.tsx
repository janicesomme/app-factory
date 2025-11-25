import { ButtonHTMLAttributes } from "react";

export function PrimaryButton(props: ButtonHTMLAttributes<HTMLButtonElement>) {
  return (
    <button
      {...props}
      style={{
        padding: "10px 16px",
        background: "linear-gradient(135deg, #5a6ff0 0%, #7dd7ff 100%)",
        color: "#0b1021",
        border: "none",
        borderRadius: "10px",
        fontWeight: 700,
        cursor: "pointer",
        boxShadow: "0 10px 30px rgba(0,0,0,0.25)",
        ...props.style
      }}
    />
  );
}
