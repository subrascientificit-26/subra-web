'use client';

export default function CustomProductFeatures() {
  const features = [
    {
      title: 'Expert Support',
      description: 'Our team of experts will assist you at every step',
      icon: '👨‍💼',
    },
    {
      title: 'High Quality Standards',
      description: 'All products manufactured as per international quality standards',
      icon: '✓',
    },
    {
      title: 'Confidentiality Assured',
      description: 'Your requirements are 100% confidential',
      icon: '🔒',
    },
    {
      title: 'Timely Delivery',
      description: 'We ensure on-time delivery across the globe',
      icon: '🌍',
    },
  ];

  return (
    <div className="w-full bg-slate-950 text-white py-16 px-4 md:px-8">
      <div className="max-w-7xl mx-auto">
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
          {features.map((feature, index) => (
            <div
              key={index}
              className="border border-gray-700 rounded-lg p-6 hover:border-blue-500 transition group"
            >
              <div className="text-4xl mb-4 group-hover:scale-110 transition">{feature.icon}</div>
              <h3 className="font-semibold text-lg mb-2">{feature.title}</h3>
              <p className="text-gray-400 text-sm leading-relaxed">
                {feature.description}
              </p>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
}
