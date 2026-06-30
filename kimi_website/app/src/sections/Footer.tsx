export default function Footer() {
  return (
    <footer
      className="border-t-2 border-vintage-gold"
      style={{
        background: '#1E130C',
        padding: '2.5rem 0',
      }}
    >
      <div className="max-w-content mx-auto px-6 lg:px-10 flex flex-col md:flex-row items-center justify-between gap-4">
        <p className="font-body text-xs-custom font-normal tracking-[0.06em] text-vintage-muted">
          &copy; 2025 Siddharth Chitnis. All rights reserved.
        </p>
        <p className="font-body text-xs-custom font-normal tracking-[0.06em] text-vintage-muted">
          Designed with care
        </p>
      </div>
    </footer>
  )
}
