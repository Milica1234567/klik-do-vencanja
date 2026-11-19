import SignalNav from "../../signal/SignalNav";

type HeaderProps = {
  variant?: "landing" | "page";
};

/** Compatibility wrapper — marketing chrome is SignalNav. */
function Header({ variant = "landing" }: HeaderProps) {
  return <SignalNav variant={variant === "page" ? "page" : "home"} />;
}

export default Header;
