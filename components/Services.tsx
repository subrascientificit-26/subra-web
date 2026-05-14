import {
  Lock,
  ShoppingBag,
  Users,
  Zap,
  CheckCircle,
} from 'lucide-react';

const services = [
  {
    icon: Lock,
    title: 'Secure & Safe',
    description: 'Your data and transactions are always secure',
  },
  {
    icon: ShoppingBag,
    title: 'Easy Ordering',
    description: 'Simple and quick ordering experience',
  },
  {
    icon: Users,
    title: 'Trusted by Professionals',
    description: 'Serving research labs, industries & institutions',
  },
  {
    icon: Zap,
    title: 'Competitive Pricing',
    description: 'Best prices with great value',
  },
  {
    icon: CheckCircle,
    title: 'Satisfaction Guaranteed',
    description: 'Committed to quality and service excellence',
  },
];

export default function Services() {
  return (
    <section className="bg-slate-950 text-white border-t border-b border-gray-700 py-4">
      <div className="max-w-[98%] mx-auto px-2 sm:px-3 lg:px-4">

        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-5 divide-y sm:divide-y-0 lg:divide-x divide-gray-700">

          {services.map((service, index) => {
            const Icon = service.icon;

            return (
              <div
                key={index}
                className="flex items-start gap-5 px-4 py-4"
              >
                <div className="flex-shrink-0">
                  <div className="w-15 h-15 flex items-center justify-center rounded-full border border-blue-400">
                    <Icon
                      size={25}
                      className="text-blue-400"
                    />
                  </div>
                </div>
                <div>
                  <h3 className="font-semibold text-sm sm:text-[15px] mb-1">
                    {service.title}
                  </h3>

                  <p className="text-xs sm:text-[13px] text-gray-400 leading-5">
                    {service.description}
                  </p>
                </div>
              </div>
            );
          })}

        </div>
      </div>
    </section>
  );
}