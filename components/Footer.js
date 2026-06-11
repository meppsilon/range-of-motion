export default function Footer() {
  return (
    <footer className="border-t border-maroon/10 bg-cream">
      <div className="mx-auto flex max-w-6xl flex-col items-center justify-between gap-4 px-4 py-8 text-sm text-maroon/70 sm:flex-row">
        <p>© {new Date().getFullYear()} Range of Motion. All rights reserved.</p>
        <a
          href="https://instagram.com/shoprangeofmotion"
          target="_blank"
          rel="noopener noreferrer"
          className="text-maroon underline hover:no-underline"
        >
          @shoprangeofmotion
        </a>
      </div>
    </footer>
  )
}
