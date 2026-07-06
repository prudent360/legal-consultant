import { Container } from "./ui";
import { Icon } from "./Icon";
import { site } from "@/lib/site";

const requirements = [
  {
    icon: "bulb",
    title: "Business Names",
    body: "Provide at least 2 unique business name options for availability search.",
  },
  {
    icon: "userCheck",
    title: "Valid ID Card",
    body: "NIN, Voter's Card, International Passport or Driver's License.",
  },
  {
    icon: "image",
    title: "Passport Photo",
    body: "A clear digital copy of your passport photograph.",
  },
  {
    icon: "phone",
    title: "Contact Details",
    body: "Local business address, email, and functioning phone number.",
  },
];

export function Requirements() {
  return (
    <section className="bg-white py-24">
      <Container>
        <div className="grid gap-12 lg:grid-cols-2 lg:items-center lg:gap-16">
          {/* Left: requirements */}
          <div>
            <h2 className="text-3xl font-bold leading-tight text-navy-900 sm:text-4xl">
              Requirements for CAC Registration in Nigeria
            </h2>
            <p className="mt-6 max-w-xl text-lg leading-relaxed text-gray-500">
              Before we begin the registration process, please ensure you have
              the following documents ready. Scan or snap clear copies of these
              and have them ready for WhatsApp submission.
            </p>

            <div className="mt-10 grid gap-8 sm:grid-cols-2">
              {requirements.map((r) => (
                <div key={r.title} className="flex gap-4">
                  <span className="flex h-12 w-12 shrink-0 items-center justify-center rounded-xl bg-navy-800 text-white shadow-sm">
                    <Icon name={r.icon} className="h-6 w-6" />
                  </span>
                  <div>
                    <h3 className="text-lg font-bold text-navy-900">
                      {r.title}
                    </h3>
                    <p className="mt-1 text-sm leading-relaxed text-gray-500">
                      {r.body}
                    </p>
                  </div>
                </div>
              ))}
            </div>

            <div className="mt-12 border-l-2 border-navy-800 pl-5">
              <p className="text-sm leading-relaxed text-navy-800">
                <span className="font-bold">Note:</span> For Limited Liability
                Companies, we will also need details of Directors and
                Shareholders (IDs and Addresses).
              </p>
            </div>
          </div>

          {/* Right: help card */}
          <div className="rounded-3xl bg-navy-950 p-8 shadow-xl shadow-navy-950/10 sm:p-12">
            <h3 className="text-2xl font-bold text-white">
              Need help with these?
            </h3>
            <p className="mt-5 leading-relaxed text-white/60">
              Don&apos;t worry if you don&apos;t have everything ready yet. Chat
              with our agent and we can guide you on how to get your NIN or
              alternative ID for registration.
            </p>
            <a
              href={`https://wa.me/${site.whatsapp}?text=${encodeURIComponent(
                "Hello, I need help getting my documents ready for CAC registration.",
              )}`}
              className="mt-8 inline-flex items-center gap-2 rounded-xl bg-white px-7 py-4 text-sm font-bold text-navy-900 transition-transform hover:scale-[1.02]"
            >
              <Icon name="whatsapp" className="h-5 w-5 text-navy-800" />
              Get Support on WhatsApp
            </a>
          </div>
        </div>
      </Container>
    </section>
  );
}
