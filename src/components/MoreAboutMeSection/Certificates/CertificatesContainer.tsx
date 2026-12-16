import { MY_CERTIFICATES } from "../../../constants/MyCertificates";
import Certificate from "./Certificate";

export default function CertificatesContainer() {
  return (
    <section className="flex flex-col gap-10 ">
      <h2 className=" dark:text-secondary-400 text-secondary-500 sm:text-4xl text-3xl">
        My Certificates
      </h2>
      {MY_CERTIFICATES.map(
        (cer) =>
          cer.field == "web development" && (
            <Certificate
              key={cer.id}
              date={cer.date}
              name={cer.name}
              grantedFrom={cer.grantedFrom}
              company={cer.aquiredBy}
              degree={cer.degree}
              description={cer.description}
            />
          ),
      )}
      {MY_CERTIFICATES.map(
        (cer) =>
          cer.field == "machine learning" && (
            <Certificate
              key={cer.id}
              date={cer.date}
              name={cer.name}
              grantedFrom={cer.grantedFrom}
              company={cer.aquiredBy}
              degree={cer.degree}
              description={cer.description}
            />
          ),
      )}
      <div className="w-full h-1 md:w-0 px-10 dark:bg-light-500 bg-dark-500"></div>
    </section>
  );
}
