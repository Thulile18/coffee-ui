import './SectionHeading.css';

interface SectionHeadingProps {
  title: string;
  subtitle: string;
}

function SectionHeading({ title, subtitle }: SectionHeadingProps) {
  return (
    <div className="section-heading">
      <h2>{title}</h2>
      <p>{subtitle}</p>
    </div>
  );
}

export default SectionHeading;
