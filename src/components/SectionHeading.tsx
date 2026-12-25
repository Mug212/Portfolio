import SelectBox from "./SelectBox";

type Props = {
  comment: string;
  title: string;
  highlight: string;
  subtitle?: string;
};

/** Boxed section label, then a large display heading. */
const SectionHeading = ({ comment, title, highlight, subtitle }: Props) => (
  <div className="mb-14 text-center" data-reveal>
    <SelectBox className="mb-6 px-3 py-1 font-mono text-xs uppercase tracking-[0.2em] text-primary">
      {comment}
    </SelectBox>
    <h2 className="text-4xl font-light leading-[1.05] text-foreground md:text-6xl">
      {title} <span className="text-gradient">{highlight}</span>
    </h2>
    {subtitle && <p className="mx-auto mt-5 max-w-2xl text-lg text-muted-foreground">{subtitle}</p>}
  </div>
);

export default SectionHeading;
