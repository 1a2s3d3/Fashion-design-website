import ReusableSection from "./ReusableSection";

function Services() {
  const servicesData = [
    {
      number: "01",
      text: "Custom Sewing",
    },
    {
      number: "02",
      text: "Fashion Styling",
    },
  ];

  return (
    <ReusableSection
      title="Our Services"
      cards={servicesData}
    />
  );
}

export default Services;