type PageIntroProps = { title: string; lead: string };

export function PageIntro({ title, lead }: PageIntroProps) {
  return (
    <div className="shell pb-16 pt-16 sm:pt-24 md:pb-24">
      <h1 className="display max-w-5xl text-[clamp(2.5rem,7vw,6rem)]">
        {title}
      </h1>
      <p className="mt-7 max-w-2xl text-lg leading-relaxed text-mist sm:text-xl">
        {lead}
      </p>
    </div>
  );
}
