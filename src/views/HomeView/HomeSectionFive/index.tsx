import { ArrowRight } from "lucide-react";
import ButtonPrimary from "../../../components/ui/buttons/ButtonPrimary";
import Label from "../../../components/ui/texts/Label";
import { useNavigate } from "react-router-dom";

const HomeSectionFive = () => {
  const navigate = useNavigate();
  return (
    <section className="bg-secondary-dark px-space-sm border-outline-dark w-full border-t py-12">
      <div className="section-max gap-space-sm flex flex-col items-center justify-start">
        <Label label="join the race" />
        <h2 className="font-instrument-sans text-surface text-center text-3xl font-extrabold lg:text-5xl lg:leading-14">
          SIAP MENJADI <br className="md:hidden" /> BAGIAN{" "}
          <br className="hidden lg:inline" /> DARI
          <br className="md:hidden" /> EVENT BERIKUTNYA?
        </h2>

        <p className="text-outline text-md text-center leading-6 font-medium">
          Amankan slot lari Anda sekarang, rasakan atmosfer kompetisi jalan raya
          Kota Metro, dan <br className="hidden lg:inline" /> raih medali
          finisher eksklusif musim 2027.
        </p>

        <ButtonPrimary
          label="temukan event sekarang"
          icon={ArrowRight}
          callBack={() => navigate("/event")}
        />
      </div>
    </section>
  );
};

export default HomeSectionFive;
