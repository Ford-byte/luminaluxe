import "@/styles/globals.css";
import Menu from "./components/_layout/Menu";
import Footer from "./components/_layout/Footer";

export default function App({ Component, pageProps }) {
  return (
    <div className="">
      <Menu />
      <Component {...pageProps} />
      <Footer />
    </div>
  );
}
