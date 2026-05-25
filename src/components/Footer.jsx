const Footer = () => {
return (
<footer className="bg-[#111111] mt-24 text-white">
<div className="max-w-7xl mx-auto px-6 py-20">
<div className="grid md:grid-cols-4 gap-10">
<div>
<h1 className="text-5xl font-black mb-5">
NovaNews
</h1>
<p className="text-gray-400 leading-relaxed">
Modern futuristic editorial platform for technology,
business and science news.
</p>
</div>
<div>
<h2 className="font-bold mb-4">Company</h2>
<div className="space-y-3 text-gray-400">
<p>About</p>
<p>Careers</p>
<p>Contact</p>
</div>
</div>
<div>
<h2 className="font-bold mb-4">Resources</h2>
<div className="space-y-3 text-gray-400">
<p>Blog</p>
<p>Help Center</p>
<p>Support</p>
</div>
</div>
<div>
<h2 className="font-bold mb-4">Social</h2>
<div className="space-y-3 text-gray-400">
<p>Instagram</p>
<p>Twitter</p>
<p>LinkedIn</p>
</div>
</div>
</div>
<div className="border-t border-gray-800 mt-14 pt-6 text-gray-500
text-sm">
© 2026 NovaNews. All rights reserved.
</div>
</div>
</footer>
)
}
export default Footer