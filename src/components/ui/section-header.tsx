type SectionHeaderProps = {
  eyebrow: string;
  title: string;
};

export function SectionHeader({ eyebrow, title }: SectionHeaderProps) {
  return (
    <div className="section-header" data-reveal>
      <p className="section-kicker">{eyebrow}</p>
      <h2 className="section-title">
        {title}
        <span>.</span>
      </h2>
    </div>
  );
}
