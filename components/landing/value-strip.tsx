import { FaDrumstickBite, FaPepperHot, FaTruckFast } from "react-icons/fa6";

const valueItems = [
  {
    icon: FaDrumstickBite,
    title: "No Bone Hassle",
    description:
      "100% juicy boneless chicken cutlets cooked to crunch perfection.",
  },
  {
    icon: FaPepperHot,
    title: "Signature Dips",
    description: "Crafted dipping sauces to customize every single bite.",
  },
  {
    icon: FaTruckFast,
    title: "Fresh & Hot Delivery",
    description: "Order direct through GrabFood or FoodPanda in Alabang.",
  },
];

export default function ValueStrip() {
  return (
    <section className="bg-gold-light py-12 px-6">
      <div className="max-w-7xl mx-auto grid grid-cols-1 md:grid-cols-3 gap-8">
        {valueItems.map((item) => {
          const Icon = item.icon;
          return (
            <div key={item.title} className="flex items-start gap-4">
              <div className="flex-shrink-0 w-14 h-14 rounded-full bg-crimson text-white flex items-center justify-center text-2xl shadow-warm-sm">
                <Icon aria-hidden="true" />
              </div>
              <div>
                <h4 className="font-heading uppercase text-2xl text-dark-text leading-none mb-1">
                  {item.title}
                </h4>
                <p className="text-body-text text-[15px] leading-snug m-0">
                  {item.description}
                </p>
              </div>
            </div>
          );
        })}
      </div>
    </section>
  );
}
