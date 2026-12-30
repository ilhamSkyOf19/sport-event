import { Link } from "react-router-dom";
import LabelIcon from "../../components/ui/texts/LabelIcon";
import { Mail, MapPin, Phone } from "lucide-react";

const navigasiFooter: { label: string; link: string }[] = [
  {
    label: "Beranda",
    link: "/",
  },
  {
    label: "Daftar Event",
    link: "/event",
  },
  {
    label: "Metro City Run 2027",
    link: "/event/2",
  },
  {
    label: "Pendaftaran Event",
    link: "/pendaftaran-event",
  },
  {
    label: "Tentang Kami",
    link: "/tentang-kami",
  },
];

const Footer = () => {
  return (
    <footer className="bg-dark-surface border-outline-dark w-full border-t">
      <div className="section-max px-space-sm py-space-md gap-space-md flex w-full flex-col items-start justify-start">
        <div className="gap-space-md flex w-full flex-col items-start justify-start lg:grid lg:grid-cols-3 lg:flex-row">
          <div className="gap-space-md flex w-full flex-col items-start justify-start md:flex-row lg:col-span-2 lg:grid lg:w-auto lg:grid-cols-4">
            <div className="gap-space-xs flex w-full flex-col items-start justify-start lg:col-span-2 lg:w-auto">
              <div className="flex flex-2 flex-col items-start justify-start md:col-span-1 md:flex-auto">
                <h1 className="font-instrument-sans text-surface text-md leading-4 font-bold uppercase">
                  metro sport event
                </h1>
                <span className="text-outline text-xs font-bold uppercase">
                  dispora kota metro
                </span>
              </div>

              <p className="text-outline text-sm leading-5 lg:leading-6">
                Platform resmi penyelenggaraan dan pendaftaran event olahraga
                Dinas Kepemudaan, Olahraga, dan Pariwisata Kota Metro, Provinsi
                Lampung.
              </p>
            </div>

            <div className="hidden grid-cols-1 lg:flex" />

            <div className="gap-space-sm flex w-full flex-col items-start justify-start lg:col-span-1 lg:w-auto">
              <span className="text-surface text-xs font-bold uppercase">
                navigasi
              </span>

              <div className="gap-space-xs flex w-full flex-col items-start justify-start">
                {navigasiFooter.map((item, index) => (
                  <Link
                    key={index}
                    to={item.link}
                    className="text-outline hover:text-primary active:text-primary text-sm font-medium transition-colors duration-200 ease-in-out"
                  >
                    {item.label}
                  </Link>
                ))}
              </div>
            </div>
          </div>

          <div className="gap-space-sm flex w-full flex-col items-start justify-start lg:col-span-1 lg:w-auto">
            <span className="text-surface text-xs font-bold uppercase">
              kontak & alamat
            </span>

            <div className="gap-space-xs flex w-full flex-col items-start justify-start">
              <LabelIcon
                itemsStart
                icon={MapPin}
                small
                text={{
                  value:
                    "Jl. Jendral Sudirman No.112, Metro, Kec. Metro Pusat, Kota Metro, Lampung 34112",
                  customColorText: "text-outline",
                  linkBlank: "https://maps.app.goo.gl/6nWEtSeekRK1D3z2A",
                }}
              />

              <LabelIcon
                itemsStart
                icon={Mail}
                small
                text={{
                  value: "event@dispora.metrokota.go.id",
                  customColorText: "text-outline",
                  linkBlank:
                    "https://mail.google.com/mail/?view=cm&fs=1&to=event@dispora.metrokota.go.id",
                }}
              />

              <LabelIcon
                itemsStart
                icon={Phone}
                small
                text={{
                  value: "+62 858 9689 0881",
                  customColorText: "text-outline",
                  linkBlank: "https://wa.me/6285896890881",
                }}
              />
            </div>
          </div>
        </div>

        <div className="py-space-sm gap-space-sm border-gray-text flex w-full flex-col items-center justify-start border-t md:flex-row md:justify-between">
          <span className="text-outline text-center text-xs md:text-sm">
            &copy; 2027 Dispora Kota Metro. Seluruh hak cipta dilindungi.
          </span>

          <div className="gap-space-sm flex w-full flex-row items-center justify-center md:w-auto">
            <a
              href="https://www.instagram.com/disporaparekraf.metro?utm_source=ig_web_button_share_sheet&avpt=ZDNlZDc0MzIxNw=="
              target="_blank"
              rel="noopener noreferrer"
              className="text-outline hover:text-primary active:text-primary text-xs font-bold uppercase transition-colors duration-200 ease-in-out"
            >
              instagram
            </a>
            <a
              href="https://www.youtube.com/channel/UCBSeEU3JbDqOsEQJW1IP3Ig"
              target="_blank"
              rel="noopener noreferrer"
              className="text-outline hover:text-primary active:text-primary text-xs font-bold uppercase transition-colors duration-200 ease-in-out"
            >
              youtube
            </a>
            <a
              href="https://www.tiktok.com/@disporaparekraf.metro"
              target="_blank"
              rel="noopener noreferrer"
              className="text-outline hover:text-primary active:text-primary text-xs font-bold uppercase transition-colors duration-200 ease-in-out"
            >
              tiktok
            </a>
          </div>
        </div>
      </div>
    </footer>
  );
};

export default Footer;
