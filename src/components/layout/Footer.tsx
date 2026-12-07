'use client';

interface FooterProps {
  lastUpdated?: string;
}

export default function Footer({ lastUpdated }: FooterProps) {
  return (
    <footer className="max-w-6xl mx-auto lg:px-8 lg:grid lg:grid-cols-3 lg:gap-12">
      <p className="px-4 pt-2 pb-6 text-center text-xs text-neutral-500 sm:px-6 sm:text-right lg:col-start-2 lg:col-span-2 lg:px-0">
        <span className="inline-block">
            Last updated: {lastUpdated || new Date().toLocaleDateString('en-US', { year: 'numeric', month: 'long', day: 'numeric' })}
        </span>
        <span aria-hidden="true" className="mx-2">&middot;</span>
        <a className="inline-block hover:underline" href="https://github.com/xyjoey/PRISM" target="_blank" rel="noopener noreferrer">
          Built with PRISM
        </a>
      </p>
    </footer>
  );
}
