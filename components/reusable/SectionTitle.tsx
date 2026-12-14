type SectionTitleProps = {
  children: string;
};

export default function SectionTitle({ children }: SectionTitleProps) {
  const words = children.split(" ");

  return (
    <h2 className="text-center text-4xl font-black uppercase tracking-wider sm:text-5xl">
      {words.map((word, index) => (
        <span
          key={`${word}-${index}`}
          className={index === 1 ? "text-blue-500" : ""}
        >
          {word}
          {index < words.length - 1 ? " " : ""}
        </span>
      ))}
    </h2>
  );
}
