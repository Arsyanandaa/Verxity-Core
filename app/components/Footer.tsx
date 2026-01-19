export default function Footer() {
  return (
    <footer className="bg-gradient-footer text-white pt-20 pb-10">
      <div className="container mx-auto px-6 grid md:grid-cols-4 gap-8 mb-16">
        <div>
          <h3 className="text-2xl font-bold mb-4">Agency</h3>
          <p className="text-slate-400">Building digital products that matter.</p>
        </div>
        <div>
          <h4 className="font-bold mb-4">Quick Links</h4>
          <ul className="space-y-2 text-slate-400">
            <li>About</li>
            <li>Services</li>
            <li>Portfolio</li>
          </ul>
        </div>
        <div>
          <h4 className="font-bold mb-4">Resources</h4>
          <ul className="space-y-2 text-slate-400">
            <li>Blog</li>
            <li>Careers</li>
          </ul>
        </div>
        <div>
          <h4 className="font-bold mb-4">Contact</h4>
          <p className="text-slate-400">hello@agency.com</p>
        </div>
      </div>
      <div className="text-center text-slate-500 text-sm pt-8 border-t border-slate-800">
        © 2024 Agency. All rights reserved.
      </div>
    </footer>
  );
}