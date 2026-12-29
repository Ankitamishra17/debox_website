import { SideContactButtons } from "./ContactButtons";

export default function App() {
  return (
    <div>
      {/* aapka page content */}

      <SideContactButtons
        phone="+919876543210"
        whatsappPhone="919876543210"
        side="right"
      />
    </div>
  );
}