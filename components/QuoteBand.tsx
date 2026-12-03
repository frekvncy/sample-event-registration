import FadeUp from "./FadeUp";

export default function QuoteBand() {
  return (
    <section id="quote" className="quote">
      <div className="container">
        <FadeUp as="blockquote" className="quote__block">
          <p className="quote__text">
            &ldquo;Even in the longest night, she chooses to stay gentle.&rdquo;
          </p>
          <footer className="quote__meta">A fan&apos;s note</footer>
        </FadeUp>
      </div>
    </section>
  );
}
