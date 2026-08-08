import logoImg from "../../public/FlexifySoftwareLogo.png";

interface LogoProps {
  dark?: boolean;
}

export default function Logo({ dark = false }: LogoProps) {
  return (
    <img
      src={logoImg}
      alt="Flexify Software"
      style={{
        height: "48px",
        width: "auto",
        backgroundColor: dark ? "white" : "transparent",
        padding: dark ? "6px 10px" : "0",
        borderRadius: dark ? "8px" : "0"
      }}
    />
  );
}
