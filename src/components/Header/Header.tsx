import PearlNav from "../../atelier/PearlNav";

type HeaderProps = {
  variant?: "landing" | "page";
};

function Header({ variant: _variant }: HeaderProps) {
  void _variant;
  return <PearlNav />;
}

export default Header;
