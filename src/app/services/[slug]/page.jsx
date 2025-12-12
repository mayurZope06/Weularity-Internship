import { servicesData } from "../data/servicesData";
import ServiceTemplate from "@/app/services/components/ServiceTemplate";

export default async function ServicePage({ params }) {
  const { slug } = await params; // ← unwrap Promise

  const service = servicesData.find((s) => s.slug === slug);

  if (!service) {
    return (
      <div className="min-h-screen bg-black flex flex-col items-center justify-center text-white px-8 text-center">
        {/* Icon / Image */}
        <img
          src="/images/comingsoon.png"
          alt="Coming Soon"
          className="w-40 h-40 md:w-80 md:h-80 mb-8 object-contain"
        />

        {/* Heading */}
        <h1 className="text-2xl md:text-4xl font-bold leading-tight mb-4">
          Hey, hang on tight!
        </h1>

        {/* Message */}
        <p className="text-lg md:text-xl text-gray-300 max-w-xl">
          We’re working hard behind the scenes to bring this service to you very
          soon. We're truly glad you're interested — your trust and enthusiasm
          mean a lot to us. Thank you for being here!
        </p>
      </div>
    );
  }

  return (
    <ServiceTemplate
      title={service.title}
      heroImage={service.heroImage}
      info={service.info}
      steps={service.steps}
    />
  );
}
